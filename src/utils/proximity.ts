import type { TourismItem } from '../types/tourism';

export interface ProximityResult {
  restaurants: (TourismItem & { distanceKm: number })[];
  hospital: (TourismItem & { distanceKm: number }) | null;
  transport: (TourismItem & { distanceKm: number }) | null;
}

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

/**
 * Great-circle distance between two [lat, lon] coordinates in kilometres.
 */
export function haversineKm(from: [number, number], to: [number, number]): number {
  const [lat1, lon1] = from;
  const [lat2, lon2] = to;
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return 6371 * c;
}

/**
 * On-device geodesic proximity engine.
 *
 * Produces the exact same payload as the Python/PyTorch `/proximity` endpoint
 * so the native app (and offline web use) keeps every feature working even
 * when the optional backend is not reachable.
 */
export function computeLocalProximity(
  targetCoords: [number, number],
  items: TourismItem[]
): ProximityResult {
  const ranked = items
    .filter(
      (item): item is TourismItem & { coordinates: [number, number] } =>
        Array.isArray(item.coordinates) && item.coordinates.length === 2
    )
    .map((item) => ({
      ...item,
      distanceKm: haversineKm(targetCoords, item.coordinates),
    }));

  const byDistance = (
    a: TourismItem & { distanceKm: number },
    b: TourismItem & { distanceKm: number }
  ) => a.distanceKm - b.distanceKm;

  const restaurants = ranked
    .filter((item) => item.category === 'restaurant')
    .sort(byDistance)
    .slice(0, 3);
  const hospitals = ranked.filter((item) => item.category === 'hospital').sort(byDistance);
  const transports = ranked.filter((item) => item.category === 'transport').sort(byDistance);

  return {
    restaurants,
    hospital: hospitals[0] ?? null,
    transport: transports[0] ?? null,
  };
}

export async function getStadiumProximity(
  stadiumCoords: [number, number],
  items: TourismItem[]
): Promise<ProximityResult | null> {
  const payloadItems = items
    .filter((item) => item.coordinates && item.coordinates.length === 2)
    .map((item) => ({
      id: item.id,
      category: item.category,
      coordinates: item.coordinates,
    }));

  if (payloadItems.length === 0) return null;

  const { getApiBaseUrl } = await import('../lib/api');
  const apiBaseUrl = getApiBaseUrl();

  if (apiBaseUrl) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      const response = await fetch(`${apiBaseUrl}/proximity`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          target_coords: stadiumCoords,
          items: payloadItems,
        }),
        signal: controller.signal,
      });

      if (response.ok) {
        const mlInference = await response.json();

        const hydrate = (inferredData: any) => {
          if (!inferredData) return null;
          const original = items.find((item) => item.id === inferredData.id);
          if (!original) return null;
          return { ...original, distanceKm: Number(inferredData.distanceKm) };
        };

        const remoteResult: ProximityResult = {
          restaurants: (mlInference.restaurants || []).map(hydrate).filter(Boolean),
          hospital: hydrate(mlInference.hospital),
          transport: hydrate(mlInference.transport),
        };

        if (
          remoteResult.restaurants.length > 0 ||
          remoteResult.hospital ||
          remoteResult.transport
        ) {
          return remoteResult;
        }
      } else {
        console.warn('Proximity backend returned an error, using on-device fallback.');
      }
    } catch (error) {
      console.warn('AI backend unreachable, using on-device proximity fallback.', error);
    } finally {
      clearTimeout(timeout);
    }
  }

  // Backend disabled (native default) or unreachable -> compute locally.
  return computeLocalProximity(stadiumCoords, items);
}
