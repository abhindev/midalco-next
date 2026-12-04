// Set NEXT_PUBLIC_WA_NUMBER in .env.local, e.g. 91XXXXXXXXXX (no + or spaces).
export const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER || '';

// Photography slots (keys match data-k in the sections). Put files in /public/images.
export const IMAGES = {
  a: '/images/residential-windows.jpg',
  b: '/images/entrance-door.jpg',
  c: '/images/daylight-detail.jpg',
  d: '/images/windows.jpg',
  e: '/images/doors.jpg',
  f: '/images/installation.jpg',
  g: '/images/architecture.jpg',
};
