export const rotateArrayOnStepFurther = initialArray => {
  const resultArray = [];
  initialArray?.forEach((item, index, self) => {
    if (index === self.length - 1) {
      resultArray[0] = item;
    } else {
      resultArray[index + 1] = item;
    }
  });
  return resultArray;
};
