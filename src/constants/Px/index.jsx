export const px = (size) =>
  size < 0
    ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
    : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

export const numberPx = (size) => {
  return size < 0
    ? Math.min(-1 * size * ((window.innerWidth / 100) * 0.3125), size * -1 * 2.4) * -1
    : Math.min(size * ((window.innerWidth / 100) * 0.3125), size * 2.4);
};
