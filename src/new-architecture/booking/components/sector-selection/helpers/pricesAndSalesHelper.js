import { areIntervalsOverlapping } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import moment from 'moment/moment';

const tariffKeys = ['withNormValue', 'withoutNormValue', 'caughtValue', 'helpValue'];

const isPromotionAndDiscountActive = (
  calendarData,
  promotions = {},
  selectedTariffType,
  timeZone,
) => {
  const { startDate, endDate } = calendarData;
  const { periodStart, periodEnd, objectPeriodStart, objectperiodEnd } = promotions;
  let compareStartDate = startDate;
  let compareEndDate = endDate;
  let comparePeriodStart = toZonedTime(periodStart, timeZone);
  let comparePeriodEnd = toZonedTime(periodEnd, timeZone);
  let compareObjectPeriodStart = toZonedTime(objectPeriodStart, timeZone);
  let compareObjectPeriodEnd = toZonedTime(objectperiodEnd, timeZone);
  if (selectedTariffType === 'HOUR') {
    compareStartDate = moment(startDate).startOf('day').toString();
    compareEndDate = moment(compareEndDate).startOf('day').toString();
    comparePeriodStart = moment(comparePeriodStart).startOf('day').toString();
    comparePeriodEnd = moment(comparePeriodEnd).startOf('day').toString();
    compareObjectPeriodStart = moment(compareObjectPeriodStart).startOf('day').toString();
    compareObjectPeriodEnd = moment(compareObjectPeriodEnd).startOf('day').toString();
  }
  const selectedCalendarInterval = { start: compareStartDate, end: compareEndDate };
  const isTariffPromotionActive = areIntervalsOverlapping(selectedCalendarInterval, {
    start: comparePeriodStart,
    end: comparePeriodEnd,
  });
  const isObjectPromotionActive = areIntervalsOverlapping(selectedCalendarInterval, {
    start: compareObjectPeriodStart,
    end: compareObjectPeriodEnd,
  });

  return { isTariffPromotionActive, isObjectPromotionActive };
};

const getCustomTariffDiscountAndPromotion = (
  customRateId,
  sectionDiscount,
  sectionPromotion,
  selectedPriceData,
  customRatesWithSale,
  filterData,
  timeZone,
  calendarData,
) => {
  const customTariff = filterData.configTariff.custumTarifData.item;
  const tariffName = customTariff.checked && customTariff.name;

  const selectedTariffType = filterData?.seletedTariff?.type;

  const { isTariffPromotionActive: isTariffDiscountActive } = isPromotionAndDiscountActive(
    calendarData,
    sectionDiscount,
    selectedTariffType,
    timeZone,
  );

  const { isTariffPromotionActive } = isPromotionAndDiscountActive(
    calendarData,
    sectionPromotion,
    selectedTariffType,
    timeZone,
  );

  if (tariffName && sectionDiscount && isTariffDiscountActive) {
    const discountRaw = sectionDiscount.customRates.find(
      // eslint-disable-next-line no-return-assign, no-param-reassign
      item => (item.name = tariffName) && customRateId === item.customRateId,
    )?.value;
    const discount = discountRaw ? Number(discountRaw.replaceAll('%', '')) / 100 : 0;
    if (discount) {
      return customRatesWithSale - customRatesWithSale * discount;
    }
  }

  if (tariffName && sectionPromotion && isTariffPromotionActive) {
    const promotionRaw = sectionPromotion.customRates.find(
      // eslint-disable-next-line no-return-assign, no-param-reassign
      item => (item.name = tariffName) && customRateId === item.customRateId,
    )?.value;
    const promotion = promotionRaw ? Number(promotionRaw.replaceAll('%', '')) / 100 : 0;
    if (promotion) {
      return customRatesWithSale - customRatesWithSale * promotion;
    }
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

const parsePromotionsAndDiscounts = (
  calendarData,
  promotions = {},
  selectedTariffType,
  timeZone,
) => {
  const { isTariffPromotionActive, isObjectPromotionActive } = isPromotionAndDiscountActive(
    calendarData,
    promotions,
    selectedTariffType,
    timeZone,
  );
  const { cost } = promotions;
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
) => {
  const afterSalePrice = tariffPrice - tariffPrice * (tariffSale ?? 0);
  const afterWeekendChargePrice =
    afterSalePrice + afterSalePrice * weekendCharge * counterWeekendDays;
  return afterWeekendChargePrice * counterDays;
};

export {
  calculateResultTariffPrice,
  getCustomTariffDiscountAndPromotion,
  isPromotionAndDiscountActive,
  parsePromotionsAndDiscounts,
  parseTariffPrices,
};
