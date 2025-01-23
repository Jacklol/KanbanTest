import { areIntervalsOverlapping } from 'date-fns';

const tariffKeys = ['withNormValue', 'withoutNormValue', 'caughtValue', 'helpValue'];

const getCustomTariffDiscount = (
  customRateId,
  sectionDiscount,
  selectedPriceData,
  customRatesWithSale,
  filterData,
) => {
  const customTariff = filterData.configTariff.custumTarifData.item;
  const tariffName = customTariff.checked && customTariff.name;

  if (tariffName && sectionDiscount) {
    const discountRaw = sectionDiscount.customRates.find(
      // eslint-disable-next-line no-return-assign, no-param-reassign
      item => (item.name = tariffName) && customRateId === item.customRateId,
    )?.value;
    if (discountRaw) {
      const discount = Number(discountRaw.replaceAll('%', '')) / 100;
      return customRatesWithSale - customRatesWithSale * discount;
    }
    return customRatesWithSale;
  }

  return customRatesWithSale;
};

const parseTariffPrices = (tariffPricesRaw = {}) => {
  const resultTariffKeys = [...tariffKeys, 'cost', 'helpValue'];
  const tariffPrices = {};
  // eslint-disable-next-line no-restricted-syntax
  for (const key of resultTariffKeys) {
    tariffPrices[key] = Number(tariffPricesRaw[key]) || 0;
  }
  return tariffPrices;
};

const parsePromotionsAndDiscounts = (calendarData, promotions = {}) => {
  const { startDate, endDate } = calendarData;
  const { periodStart, periodEnd, objectPeriodStart, objectperiodEnd, cost } = promotions;
  const selectedCalendarInterval = { start: startDate, end: endDate };
  const isTariffPromotionActive = areIntervalsOverlapping(selectedCalendarInterval, {
    start: periodStart,
    end: periodEnd,
  });
  const isObjectPromotionActive = areIntervalsOverlapping(selectedCalendarInterval, {
    start: objectPeriodStart,
    end: objectperiodEnd,
  });
  const filteredPromotions = {};
  // eslint-disable-next-line no-restricted-syntax
  for (const key of tariffKeys) {
    const promotion = isTariffPromotionActive ? promotions[key] : null;
    filteredPromotions[key] = promotion ? promotion.replaceAll('%', '') / 100 : null;
  }

  filteredPromotions.cost = isObjectPromotionActive ? cost.replaceAll('%', '') / 100 : null;
  return filteredPromotions;
};

const calculateResultTariffPrice = (
  tariffPrice,
  counterDays,
  weekendCharge = 0,
  counterWeekendDays = 0,
  tariffSale = 0,
) =>
  tariffPrice * counterDays +
  tariffPrice * weekendCharge * counterWeekendDays -
  tariffPrice * (tariffSale ?? 0);

export {
  calculateResultTariffPrice,
  getCustomTariffDiscount,
  parsePromotionsAndDiscounts,
  parseTariffPrices,
};
