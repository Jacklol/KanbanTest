const getCustomTariffPromotion = (customRates, custumTarifData) => {
  const rate = customRates.find(
    currentRate => currentRate.customRateId === custumTarifData.item.customRateId,
  );
  const { value: currentPromotionValue, checked: isPromotionActive } = rate || {};
  if (currentPromotionValue && isPromotionActive) {
    return currentPromotionValue;
  }
  return null;
};

export const getTariffPromotion = (
  promotion,
  isCurrentTariffCaught,
  isCurrentTariffWithNorm,
  isCurrentTariffWithoutNorm,
  custumTarifData,
  isPromotionActiveNow,
  isObjectPromotionActiveNow,
  counterHelpers,
) => {
  const {
    cost,
    caughtValue,
    helpValue,
    isWithNorm,
    withNormValue,
    isWithoutNorm,
    withoutNormValue,
    customRates,
  } = promotion;
  let resultPromotion = null;
  if (isPromotionActiveNow) {
    if (isCurrentTariffCaught && caughtValue) {
      const parsedHelpValue = (counterHelpers && helpValue?.slice(0, -1)) || 0;
      const parsedCaughtValue = caughtValue.slice(0, -1);
      resultPromotion = parsedHelpValue > parsedCaughtValue ? helpValue : caughtValue;
    } else if (isCurrentTariffWithNorm && isWithNorm) resultPromotion = withNormValue;
    else if (isCurrentTariffWithoutNorm && isWithoutNorm) {
      resultPromotion = withoutNormValue;
    } else if (custumTarifData?.checked && customRates.length > 0) {
      resultPromotion = getCustomTariffPromotion(customRates, custumTarifData);
    }
  }
  const objectPromotion = Number(cost?.slice(0, -1)) || 0;
  const tariffPromotion = Number(resultPromotion?.slice(0, -1)) || 0;
  const isObjectPromotionBiggerTariffPromotion = objectPromotion > tariffPromotion;
  if (
    isObjectPromotionActiveNow &&
    ((cost && !resultPromotion) || isObjectPromotionBiggerTariffPromotion)
  ) {
    resultPromotion = cost;
  }
  return resultPromotion?.slice(0, -1) || null;
};
