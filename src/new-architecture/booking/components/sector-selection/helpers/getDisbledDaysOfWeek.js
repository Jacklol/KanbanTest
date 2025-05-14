/* eslint-disable unicorn/no-array-for-each */
/* eslint-disable no-restricted-syntax */
const rotateArrayOnStepFurther = initialArray => {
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

const getSectorDisabledDaysOfWeek = sector => {
  const allowanceSectionGroups = sector?.sectionAllowance;
  if (allowanceSectionGroups) {
    const newDisabledDays = [];
    const { weekends, workdays } = allowanceSectionGroups;
    if (weekends && workdays) {
      const formattedWeekends = rotateArrayOnStepFurther(weekends);
      const formattedWorkdays = rotateArrayOnStepFurther(workdays);
      for (const [index, weekend] of formattedWeekends.entries()) {
        if (!weekend && !formattedWorkdays?.[index]) {
          newDisabledDays.push(index);
        }
      }
      return newDisabledDays.length > 0 ? newDisabledDays : null;
    }
  }
  return null;
};

export { getSectorDisabledDaysOfWeek };
