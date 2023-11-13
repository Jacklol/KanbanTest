 export const px = (size) =>
  size < 0
    ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
    : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

  

    export const  numberPx = (size) => {
     return size < 0
      ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
      : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;
    }


/*     @function px($size) {
      @if max($size, 0) == 0 {
        @return calc(min(calc($size * -1 * 0.3125vw), calc($size * -1 * 2.4px)) * -1);
      } @else {
        @return min(calc($size * 0.3125vw), calc($size * 2.4px));
      }
    } */
