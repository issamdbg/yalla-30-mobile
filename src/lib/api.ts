import { Capacitor } from '@capacitor/core';

/**
 * Base URL of the optional Yalla 30 Python AI backend.
 *
 * - Web: defaults to http://localhost:8000 (same as the original project).
 * - Native (iOS / Android): disabled unless VITE_API_BASE_URL is provided at
 *   build time. The app then uses its built-in on-device fallbacks, so the AI
 *   guide and the proximity engine keep working without any server.
 *
 * Examples for a native build:
 *   VITE_API_BASE_URL=http://10.0.2.2:8000        (Android emulator)
 *   VITE_API_BASE_URL=http://192.168.1.50:8000    (physical device on LAN)
 *   VITE_API_BASE_URL=https://api.example.com     (production HTTPS)
 */
export function getApiBaseUrl(): string {
  const configured = String(import.meta.env.VITE_API_BASE_URL ?? '')
    .trim()
    .replace(/\/+$/, '');

  if (configured) return configured;
  return Capacitor.isNativePlatform() ? '' : 'http://localhost:8000';
}
