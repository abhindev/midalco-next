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

// Product configuration showcase images (keys match profile IDs in Experience.jsx).
export const SYSTEM_IMAGES = {
  'T-62': '/images/system-t62.jpg',
  'P-60': '/images/system-p60.jpg',
  'T-60': '/images/system-t60.jpg',
  'P-55': '/images/system-p55.jpg',
  'P-39': '/images/system-p39.jpg',
};
