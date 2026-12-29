export const CLOSED = ['COMPLETED', 'CANCELLED'];
export const isOpen = (job) => !CLOSED.includes(job.status);
export const directionsUrl = (lat, lng) => `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
export const upiLink = (job) =>
  `upi://pay?${new URLSearchParams({
    pa: job.mechanic_upi,
    pn: job.provider_name || 'Mechanic',
    am: Number(job.amount).toFixed(2),
    cu: 'INR',
    tn: job.request_number
  }).toString().replace(/\+/g, '%20').replace(/%40/g, '@')}`;
