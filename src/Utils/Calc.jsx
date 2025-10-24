export const MULTIPLIERS = {
  Sweden: 7.35,
  China: 11.53,
  Brazil: 15.63,
  Australia: 50.09
};

export function calcCost(weight, country) {
  const w = Number(weight) || 0;
  const m = MULTIPLIERS[country] || 0;
  return w * m;
}

export function formatINR(num) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(num);
}

/** Convert hex #RRGGBB -> 'rgb(R, G, B)' */
export function hexToRgb(hex) {
  if (!hex) return 'rgb(255, 255, 255)';
  const h = hex.replace('#','');
  if (h.length !== 6) return 'rgb(255, 255, 255)';
  const bigint = parseInt(h, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgb(${r}, ${g}, ${b})`;
}
