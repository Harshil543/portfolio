import { useEffect, useState, useSyncExternalStore } from 'react';

/** Current time, refreshed every 15s (enough for a minute-precision clock). */
export function useClock(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

function subscribeOnline(cb: () => void) {
  window.addEventListener('online', cb);
  window.addEventListener('offline', cb);
  return () => {
    window.removeEventListener('online', cb);
    window.removeEventListener('offline', cb);
  };
}

export function useOnline(): boolean {
  return useSyncExternalStore(subscribeOnline, () => navigator.onLine, () => true);
}

interface BatteryLike extends EventTarget {
  level: number;
  charging: boolean;
}

/** The visitor's real battery level where the Battery API exists (Chromium); otherwise a full battery. */
export function useBattery(): { level: number; charging: boolean } {
  const [state, setState] = useState({ level: 1, charging: false });
  useEffect(() => {
    const nav = navigator as Navigator & { getBattery?: () => Promise<BatteryLike> };
    if (!nav.getBattery) return;
    let battery: BatteryLike | null = null;
    let alive = true;
    const update = () => battery && alive && setState({ level: battery.level, charging: battery.charging });
    nav.getBattery().then((b) => {
      battery = b;
      update();
      b.addEventListener('levelchange', update);
      b.addEventListener('chargingchange', update);
    }).catch(() => {});
    return () => {
      alive = false;
      battery?.removeEventListener('levelchange', update);
      battery?.removeEventListener('chargingchange', update);
    };
  }, []);
  return state;
}
