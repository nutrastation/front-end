'use client';

import { useEffect, useRef } from 'react';

const IDLE_LIMIT_MS = 10 * 60 * 1000; // 10 minutes
const HEARTBEAT_THROTTLE_MS = 60 * 1000; // Refresh server cookie at most once per minute on activity
const CHECK_INTERVAL_MS = 5 * 1000;
const ACTIVITY_STORAGE_KEY = 'ns_admin_last_activity';
const LOGOUT_STORAGE_KEY = 'ns_admin_logout_at';

export function AdminIdleGuard() {
  const lastActivityRef = useRef<number>(Date.now());
  const lastPingRef = useRef<number>(Date.now());
  const lastStorageWriteRef = useRef<number>(0);
  const loggingOutRef = useRef<boolean>(false);

  useEffect(() => {
    const now = Date.now();
    lastActivityRef.current = now;
    lastPingRef.current = now;
    try {
      localStorage.setItem(ACTIVITY_STORAGE_KEY, String(now));
    } catch {
      // Ignore storage failures
    }

    const triggerAutoLogout = async () => {
      if (loggingOutRef.current) return;
      loggingOutRef.current = true;
      try {
        localStorage.setItem(LOGOUT_STORAGE_KEY, String(Date.now()));
      } catch {
        // Ignore storage failures
      }
      try {
        await fetch('/api/adminportal/logout', {
          method: 'POST',
          keepalive: true,
        });
      } catch {
        // Proceed with redirect even if fetch fails
      }
      window.location.assign('/adminportal/login?reason=timeout');
    };

    const sendHeartbeat = async () => {
      try {
        const res = await fetch('/api/adminportal/ping', {
          method: 'POST',
          cache: 'no-store',
        });
        if (res.status === 401) {
          triggerAutoLogout();
        }
      } catch {
        // Ignore transient network failures
      }
    };

    const recordActivity = () => {
      if (loggingOutRef.current) return;
      const current = Date.now();

      // If more than 10 minutes passed since last recorded activity (e.g. OS sleep), log out before refreshing
      if (current - lastActivityRef.current >= IDLE_LIMIT_MS) {
        triggerAutoLogout();
        return;
      }

      lastActivityRef.current = current;

      if (current - lastStorageWriteRef.current >= 2000) {
        lastStorageWriteRef.current = current;
        try {
          localStorage.setItem(ACTIVITY_STORAGE_KEY, String(current));
        } catch {
          // Ignore storage failures
        }
      }

      if (current - lastPingRef.current >= HEARTBEAT_THROTTLE_MS) {
        lastPingRef.current = current;
        sendHeartbeat();
      }
    };

    const checkInactivity = () => {
      if (loggingOutRef.current) return;
      let effectiveLast = lastActivityRef.current;
      try {
        const stored = Number(localStorage.getItem(ACTIVITY_STORAGE_KEY) || '0');
        if (stored > effectiveLast) {
          effectiveLast = stored;
          lastActivityRef.current = stored;
        }
      } catch {
        // Ignore storage failures
      }

      if (Date.now() - effectiveLast >= IDLE_LIMIT_MS) {
        triggerAutoLogout();
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        checkInactivity();
      }
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === LOGOUT_STORAGE_KEY && !loggingOutRef.current) {
        loggingOutRef.current = true;
        window.location.assign('/adminportal/login?reason=timeout');
      } else if (e.key === ACTIVITY_STORAGE_KEY && e.newValue) {
        const ts = Number(e.newValue);
        if (ts > lastActivityRef.current) {
          lastActivityRef.current = ts;
        }
      }
    };

    const events: (keyof WindowEventMap)[] = [
      'mousedown',
      'mousemove',
      'keydown',
      'scroll',
      'touchstart',
      'click',
    ];

    for (const evt of events) {
      window.addEventListener(evt, recordActivity, { passive: true });
    }
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('storage', handleStorage);

    const intervalId = window.setInterval(checkInactivity, CHECK_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
      for (const evt of events) {
        window.removeEventListener(evt, recordActivity);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  return null;
}
