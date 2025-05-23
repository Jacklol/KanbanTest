import { PriceRateTypes, PriceRateTypesValues } from '@/new-architecture/constants/price-rates';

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

const getMaxPromotion = promotions => {
  let maxPromotion = 0;
  // eslint-disable-next-line no-restricted-syntax
  for (const promotion of promotions) {
    // eslint-disable-next-line no-restricted-syntax
    for (const [key, valueKey] of Object.entries(PriceRateTypesValues)) {
      const currentPromotion = promotion[valueKey];
      if (currentPromotion) {
        let promotionValue = 0;
        if (valueKey === PriceRateTypesValues.CUSTOM_RATES) {
          // eslint-disable-next-line no-restricted-syntax
          for (const currentCustomPromotion of currentPromotion) {
            const currentCustomPromotionValue =
              currentCustomPromotion?.checked && currentCustomPromotion.value
                ? currentCustomPromotion
                  ? currentCustomPromotion.value.replaceAll('%', '')
                  : 0
                : 0;
            promotionValue = Math.max(promotionValue, currentCustomPromotionValue);
          }
        } else if (promotion[PriceRateTypes[key]]) {
          promotionValue = currentPromotion ? currentPromotion.replaceAll('%', '') : 0;
        }
        maxPromotion = Math.max(maxPromotion, promotionValue);
      }
    }
  }
  return maxPromotion;
};

const getMaxFromAllPromotions = locations => {
  const allPromotions = locations
    ?.map(currentLocation => currentLocation.promotions)
    .filter(currentPromotions => currentPromotions.length)
    .map(currentPromotions => currentPromotions.flatMap(currentPromotion => currentPromotion.rates))
    .map(currentPromotionsData => getMaxPromotion(currentPromotionsData));
  return allPromotions?.length > 0 ? Math.max(...allPromotions) : 0;
};

export const getPromotionWithoutSelectedTariffAndSector = (locations, selectedTariff) => {
  if (Object.keys(selectedTariff).length === 0) {
    return getMaxFromAllPromotions(locations);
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
  isServiceOrRestSelected,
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
  const isCustomTariffActive = custumTarifData?.checked && customRates.length > 0;
  const isCaughtTariffActive = isCurrentTariffCaught && caughtValue;
  const isWithNormTariffActive = isCurrentTariffWithNorm && isWithNorm;
  const isWithoutNormTariffActive = isCurrentTariffWithoutNorm && isWithoutNorm;
  if (
    !(
      isCustomTariffActive ||
      isCaughtTariffActive ||
      isWithNormTariffActive ||
      isWithoutNormTariffActive ||
      isServiceOrRestSelected ||
      isObjectPromotionActiveNow
    )
  ) {
    return null;
  }
  if (isPromotionActiveNow) {
    if (isCaughtTariffActive) {
      const parsedHelpValue = (counterHelpers && helpValue?.slice(0, -1)) || 0;
      const parsedCaughtValue = caughtValue.slice(0, -1);
      resultPromotion = parsedHelpValue > parsedCaughtValue ? helpValue : caughtValue;
    } else if (isWithNormTariffActive) resultPromotion = withNormValue;
    else if (isWithoutNormTariffActive) {
      resultPromotion = withoutNormValue;
    } else if (isCustomTariffActive) {
      resultPromotion = getCustomTariffPromotion(customRates, custumTarifData);
    }
  }
  const objectPromotion = Number(cost?.slice(0, -1)) || 0;
  const tariffPromotion = Number(resultPromotion?.slice(0, -1)) || 0;
  const isObjectPromotionBiggerTariffPromotion = isPromotionActiveNow
    ? objectPromotion > tariffPromotion
    : true;
  const isCostPromotionActive =
    isObjectPromotionActiveNow || (isServiceOrRestSelected && isPromotionActiveNow);
  if (
    isCostPromotionActive &&
    ((cost && !resultPromotion) || isObjectPromotionBiggerTariffPromotion)
  ) {
    resultPromotion = cost;
  }
  return resultPromotion?.slice(0, -1) || null;
};
