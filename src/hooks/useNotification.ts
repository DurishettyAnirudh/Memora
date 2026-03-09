"use client";

import { useCallback, useEffect, useState } from "react";

const BACKEND_API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export function useNotification() {
  const [permission, setPermission] = useState<NotificationPermission>("default");
  const [subscriptionId, setSubscriptionId] = useState<number | null>(null);

  useEffect(() => {
    if (typeof Notification !== "undefined") {
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = useCallback(async () => {
    if (typeof Notification === "undefined") return false;
    const result = await Notification.requestPermission();
    setPermission(result);
    return result === "granted";
  }, []);

  const subscribe = useCallback(async () => {
    if (!("serviceWorker" in navigator)) return;

    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) {
      // Fetch VAPID public key from backend
      let vapidKey: string;
      try {
        const kRes = await fetch(`${BACKEND_API}/api/notifications/vapid-key`);
        const kData = await kRes.json();
        vapidKey = kData.vapid_public_key;
        if (!vapidKey) return;
      } catch {
        return;
      }

      // Convert base64url VAPID key to Uint8Array
      const padding = "=".repeat((4 - (vapidKey.length % 4)) % 4);
      const base64 = (vapidKey + padding).replace(/-/g, "+").replace(/_/g, "/");
      const rawBytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));

      sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: rawBytes,
      });
    }

    const json = sub.toJSON();
    if (!json.keys) return;

    try {
      // Register through the backend proxy (stores subscription ID in UserSettings)
      const res = await fetch(`${BACKEND_API}/api/notifications/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          endpoint: sub.endpoint,
          p256dh: json.keys.p256dh,
          auth: json.keys.auth,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setSubscriptionId(data.subscription_id);
      }
    } catch {
      // Notification server unreachable — continue without push
    }
  }, []);

  const registerServiceWorker = useCallback(async () => {
    if ("serviceWorker" in navigator) {
      await navigator.serviceWorker.register("/sw.js");
    }
  }, []);

  return {
    permission,
    subscriptionId,
    requestPermission,
    subscribe,
    registerServiceWorker,
  };
}
