export const calculatePriceValue = ({
  locationType,
  cost,
  isCaught,
  caughtValue,
  isHelp,
  helpValue,
  isWithNorm,
  withNormValue,
  isWithoutNorm,
  withoutNormValue,
  customRates,
}) => {
  if (locationType === 'FISHING') {
    const priceArray = [];
    const baseCost = cost !== '0' && cost ? +cost : 0;

    const tryPush = (flag, value) => {
      if (flag && value && value !== '0') {
        priceArray.push(+value + baseCost);
      }
    };

    tryPush(isCaught, caughtValue);
    tryPush(isHelp, helpValue);
    tryPush(isWithNorm, withNormValue);
    tryPush(isWithoutNorm, withoutNormValue);

    if (Array.isArray(customRates)) {
      customRates.forEach(cr => {
        if (cr.checked && cr.value !== '0' && cr.value !== 0) {
          priceArray.push(+cr.value + baseCost);
        }
      });
    }

    const customRatesValues = (customRates || []).map(cr => {
      if (cr.checked) return Number(cr.value);
    });

    if (
      cost !== '0' &&
      cost &&
      !isCaught &&
      !isHelp &&
      !isWithNorm &&
      !isWithoutNorm &&
      Array.isArray(customRates) &&
      customRates.length > 0 &&
      customRatesValues.every(v => v === 0)
    ) {
      priceArray.push(+cost);
    }

    return priceArray.length > 0 ? Math.min(...priceArray) : 0;
  }
  return +cost;
};
