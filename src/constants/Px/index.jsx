
export const px = (size) => {
  return size < 0
    ? `${Math.min(-1 * size * ((window.innerWidth / 100) * 0.3125), size * -1 * 2.4) * -1}px`
    : `${Math.min(size * ((window.innerWidth / 100) * 0.3125), size * 2.4)}px`;
};
