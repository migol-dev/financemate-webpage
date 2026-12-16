"use client";

import { useSyncExternalStore } from "react";

export type DevicePlatform = "android" | "ios" | "desktop" | "unknown";

function detectClientDevice(): DevicePlatform {
  if (typeof navigator === "undefined") return "unknown";
  const ua = navigator.userAgent || "";
  if (/android/i.test(ua)) return "android";
  if (/iPad|iPhone|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) {
    return "ios";
  }
  return "desktop";
}

const subscribe = () => () => {};
const getServerSnapshot = (): DevicePlatform => "unknown";

/**
 * Detecta la plataforma del visitante tras hidratación sin provocar CLS.
 * En SSR devuelve "unknown" para renderizar ambos canales en equilibrio.
 */
export function useDeviceContext(): { device: DevicePlatform; isReady: boolean } {
  const device = useSyncExternalStore(subscribe, detectClientDevice, getServerSnapshot);
  return {
    device,
    isReady: device !== "unknown",
  };
}
