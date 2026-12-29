import React, { useEffect, useState } from 'react';

const SUPPORT_PHONE = import.meta.env.VITE_SUPPORT_PHONE;

/** With no internet, offers a ready-written text message that Roadmate staff book by hand. */
export function OfflineSms() {
  const [online, setOnline] = useState(navigator.onLine);
  const [spot, setSpot] = useState('');

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);

  // GPS works without internet.
  useEffect(() => {
    if (online) return;
    navigator.geolocation?.getCurrentPosition(
      ({ coords }) => setSpot(`${coords.latitude.toFixed(5)},${coords.longitude.toFixed(5)}`),
      () => {},
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, [online]);

  if (online) return null;
  const body = `Roadmate help needed. Location: ${spot || '(type where you are)'}. Problem: `;

  return (
    <div role="alert" className="p-4 rounded-2xl border border-amber-500/40 bg-amber-950/60 text-sm text-amber-100 space-y-2">
      <p>You are offline.</p>
      {SUPPORT_PHONE ? (
        <a href={`sms:${SUPPORT_PHONE}?body=${encodeURIComponent(body)}`} className="inline-block px-4 py-2 rounded-xl bg-safety-500 text-road-950 font-bold">
          Request help by SMS
        </a>
      ) : (
        <p>Reconnect to request help.</p>
      )}
    </div>
  );
}
