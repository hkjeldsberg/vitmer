'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * useShakeToRandomize — «Rist meg!» (FEATURES_V2 §3.3).
 *
 * På pekeenheter kan en telefonrist utløse «Overrask meg!». iOS krever
 * eksplisitt samtykke via en brukerbeveging (DeviceMotionEvent
 * .requestPermission), derfor status 'needs-permission': JournalHome
 * viser da en tape-lapp med en knapp som ber om tillatelse.
 *
 * Støtte for DeviceMotionEvent (desktop, eldre nettlesere) gir
 * status 'unsupported' — da rendres det ingen knapp like det.
 */

export type ShakeStatus = 'unsupported' | 'needs-permission' | 'ready';

type DeviceMotionEventWithPermission = typeof DeviceMotionEvent & {
  requestPermission?: () => Promise<'granted' | 'denied'>;
};

/** Terskel for «risting» (m/s² inkl. tyngde) og cooldown mellom rist. */
const SHAKE_THRESHOLD = 25;
const SHAKE_COOLDOWN_MS = 1500;

export function useShakeToRandomize(onShake: () => void): {
  status: ShakeStatus;
  requestPermission: () => void;
} {
  const [status, setStatus] = useState<ShakeStatus>('unsupported');
  const handlerRef = useRef(onShake);
  handlerRef.current = onShake;
  const lastShake = useRef(0);

  const handleMotion = useCallback((event: DeviceMotionEvent) => {
    const acc = event.accelerationIncludingGravity ?? event.acceleration;
    if (!acc) return;
    const magnitude = Math.hypot(acc.x ?? 0, acc.y ?? 0, acc.z ?? 0);
    const now = Date.now();
    if (magnitude > SHAKE_THRESHOLD && now - lastShake.current > SHAKE_COOLDOWN_MS) {
      lastShake.current = now;
      handlerRef.current();
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (!isTouch || typeof DeviceMotionEvent === 'undefined') return;

    const withPermission = DeviceMotionEvent as DeviceMotionEventWithPermission;
    if (typeof withPermission.requestPermission === 'function') {
      // iOS 13+: venter på brukertrykk via knappen i JournalHome.
      setStatus('needs-permission');
      return;
    }

    window.addEventListener('devicemotion', handleMotion);
    setStatus('ready');
    return () => window.removeEventListener('devicemotion', handleMotion);
  }, [handleMotion]);

  const requestPermission = useCallback(() => {
    const withPermission = DeviceMotionEvent as DeviceMotionEventWithPermission;
    if (typeof withPermission.requestPermission !== 'function') return;
    withPermission
      .requestPermission()
      .then((result) => {
        if (result === 'granted') {
          window.addEventListener('devicemotion', handleMotion);
          setStatus('ready');
        }
      })
      .catch(() => {
        /* avslo — ingen risting, men ingenting krasjer */
      });
  }, [handleMotion]);

  return { status, requestPermission };
}