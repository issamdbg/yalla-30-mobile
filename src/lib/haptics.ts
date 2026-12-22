import { Capacitor } from '@capacitor/core';

/**
 * Fire a tiny native haptic tap. No-op on the web and never throws.
 */
export async function tapFeedback(style: 'light' | 'medium' = 'light'): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  try {
    const { Haptics, ImpactStyle } = await import('@capacitor/haptics');
    await Haptics.impact({
      style: style === 'medium' ? ImpactStyle.Medium : ImpactStyle.Light,
    });
  } catch {
    // Haptics are a progressive enhancement only.
  }
}
