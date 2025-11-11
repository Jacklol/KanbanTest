import {
  addDays,
  areIntervalsOverlapping,
  eachDayOfInterval,
  getDay,
  getOverlappingDaysInIntervals,
  isEqual,
  isWithinInterval,
  parseISO,
  startOfDay,
} from 'date-fns';
import { toZonedTime } from 'date-fns-tz';

import { LocationTypes, PeriodType } from '@/new-architecture/booking/constants/types';

const tariffKeys = ['withNormValue', 'withoutNormValue', 'caughtValue', 'helpValue'];

const isServiceOrRestSelected = locationSelectedType =>
  locationSelectedType === LocationTypes.SERVICE || locationSelectedType === LocationTypes.REST;

const getTotalPrice = (
  resultTariffPrice,
  counterGuestsValue,
  costWithSale,
  helperCostWithSale,
  countHelper,
  locationSelectedType
) => {
  if (isServiceOrRestSelected(locationSelectedType)) {
    return costWithSale + Math.round(helperCostWithSale) * countHelper;
  }
  return (
    resultTariffPrice * counterGuestsValue +
    costWithSale +
    Math.round(helperCostWithSale) * countHelper
  );
};

const getPromotionOrDiscount = (promotion, discount) => {
  if (!promotion?.promotion && !discount?.promotion) {
    return { sale: discount, isPromotion: false, isDiscount: false };
  }
  if (promotion?.promotion > 0)
    return {
      sale: promotion,
      isPromotion: promotion?.promotion > 0,
      isDiscount: discount?.promotion > 0,
    };
  if (discount?.promotion > 0)
    return {
      sale: discount,
      isPromotion: promotion?.promotion > 0,
      isDiscount: discount?.promotion > 0,
    };
};

const getWeekendIntervals = (startDate, endDate, weekendDays) => {
  if (!startDate && !endDate) return 0;

  const isWeekend = day => !!weekendDays[day === 0 ? 6 : day - 1]; // Преобразование 0 (воскресенье) в 6, остальные смещаем на -1

  const days = eachDayOfInterval({ start: startDate, end: endDate });

  if (days.length === 1) {
    const singleDay = getDay(days[0]);
    return isWeekend(singleDay) ? 1 : 0;
  }

  let weekendDaysCount = 0;

  for (let i = 0; i < days.length - 1; i++) {
    const currentDay = getDay(days[i]);
    const nextDay = getDay(addDays(days[i], 1));

    const currentIsWeekend = isWeekend(currentDay);
    const nextIsWeekend = isWeekend(nextDay);

    if (currentIsWeekend && nextIsWeekend) {
      weekendDaysCount++;
    } else if (currentIsWeekend && !nextIsWeekend) {
      weekendDaysCount++;
    }
  }

  return weekendDaysCount;
};

const toDate = d => (d instanceof Date ? d : typeof d === 'string' ? parseISO(d) : new Date(d));

const isSelectedSingleDay = (startDate, endDate) => {
  const compareStartDate = startOfDay(toDate(startDate));
  const compareEndDate = startOfDay(toDate(endDate));
  return isEqual(compareStartDate, compareEndDate);
};

const parsePromotionEndDate = (endDate, selectedTariffType) => {
  let resultDate = endDate instanceof Date ? endDate : toDate(endDate);
  // Если выбранный тариф сутки/ночь, то если выбрана дата с 16 по 17, а акция/скидка заканчивается 16, то всё равно необходимо применять акцию/скидку
  if (selectedTariffType === PeriodType.TWHOUR || selectedTariffType === PeriodType.NIGHT) {
    resultDate = addDays(resultDate, 1);
  }
  return resultDate;
};

const getDaysInPromotionCountHelper = (
  startDate,
  endDate,
  promotionStartDate,
  promotionEndDate,
  weekendDays,
  selectedTariffType
) => {
  const selectedCalendarInterval = { start: startDate, end: endDate };
  const parsedPromotionEndDate = promotionEndDate;
  const promotionInterval = {
    start: promotionStartDate,
    end: parsedPromotionEndDate,
  };
  let weekendDaysCount = 0;
  const isPromotionExistInSelectedInterval = areIntervalsOverlapping(
    selectedCalendarInterval,
    promotionInterval
  );
  const isStartOfSelectedPeriodInPromotion = isWithinInterval(startDate, promotionInterval);
  const isEndOfSelectedPeriodInPromotion = isWithinInterval(endDate, promotionInterval);
  const isEndOfSelectedPeriodIsEndOfPromotion = isEqual(parsedPromotionEndDate, endDate);
  const isStartOfSelectedPeriodIsEndOfPromotion = isEqual(parsedPromotionEndDate, startDate);

  if (isStartOfSelectedPeriodInPromotion && isEndOfSelectedPeriodInPromotion) {
    weekendDaysCount = getWeekendIntervals(startDate, endDate, weekendDays);
  } else if (
    isStartOfSelectedPeriodInPromotion &&
    !isEndOfSelectedPeriodInPromotion &&
    !isStartOfSelectedPeriodIsEndOfPromotion
  ) {
    weekendDaysCount = getWeekendIntervals(startDate, parsedPromotionEndDate, weekendDays);
  } else if (
    !isStartOfSelectedPeriodInPromotion &&
    isEndOfSelectedPeriodInPromotion &&
    !isEndOfSelectedPeriodIsEndOfPromotion
  ) {
    weekendDaysCount = getWeekendIntervals(promotionStartDate, endDate, weekendDays);
  }
  // Если акция заканчивается в середине выбранного периода (выбран период с 10 по 20, а акция идет с 14 по 18)
  else if (isPromotionExistInSelectedInterval) {
    weekendDaysCount = getWeekendIntervals(promotionStartDate, promotionEndDate, weekendDays);
    // Если в выбранный период акции нет
  } else {
    return null;
  }
  const allDaysCount =
    isSelectedSingleDay(startDate, endDate) && isStartOfSelectedPeriodInPromotion
      ? 1
      : getOverlappingDaysInIntervals(promotionInterval, selectedCalendarInterval);
  const workDaysCount = allDaysCount - weekendDaysCount;

  return {
    workDaysCount,
    weekendDaysCount,
  };
};

const getDaysInPromotionCount = (
  calendarData,
  promotions = {},
  selectedTariffType,
  timeZone,
  weekendDays
) => {
  const { startDate, endDate } = calendarData;
  const { periodStart, periodEnd, objectPeriodStart, objectperiodEnd } = promotions;
  let compareStartDate = startDate instanceof Date ? startDate : toDate(startDate);
  let compareEndDate = endDate instanceof Date ? endDate : toDate(endDate);
  let comparePeriodStart = toZonedTime(periodStart, timeZone);
  let comparePeriodEnd = toZonedTime(periodEnd, timeZone);
  let compareObjectPeriodStart = toZonedTime(objectPeriodStart, timeZone);
  let compareObjectPeriodEnd = toZonedTime(objectperiodEnd, timeZone);
  if (selectedTariffType !== PeriodType.HOUR) {
    compareStartDate = startOfDay(compareStartDate);
    compareEndDate = startOfDay(compareEndDate);
    comparePeriodStart = startOfDay(comparePeriodStart);
    comparePeriodEnd = startOfDay(comparePeriodEnd);
    compareObjectPeriodStart = startOfDay(compareObjectPeriodStart);
    compareObjectPeriodEnd = startOfDay(compareObjectPeriodEnd);
  }
  const tariffDaysInPromotion = getDaysInPromotionCountHelper(
    compareStartDate,
    compareEndDate,
    comparePeriodStart,
    comparePeriodEnd,
    weekendDays,
    selectedTariffType
  );
  const objectDaysInPromotion = getDaysInPromotionCountHelper(
    compareStartDate,
    compareEndDate,
    compareObjectPeriodStart,
    compareObjectPeriodEnd,
    weekendDays,
    selectedTariffType
  );
  return { tariffDaysInPromotion, objectDaysInPromotion };
};

const getCustomTariffDiscountAndPromotion = (
  customRateId,
  sectionDiscount,
  sectionPromotion,
  filterData,
  timeZone,
  calendarData,
  weekendDays
) => {
  const customTariff = filterData.configTariff.customTariffData.item;
  const tariffName = customTariff.checked && customTariff.name;

  const selectedTariffType = filterData?.selectedTariff?.type;

  let tariffSaleData = {
    promotion: 0,
    isPromotion: null,
    daysInPromotion: 0,
  };

  if (tariffName && sectionDiscount) {
    const discountItem = sectionDiscount.customRates.find(
      item => (item.name = tariffName) && customRateId === item.customRateId
    );
    if (discountItem?.checked) {
      const discount = discountItem?.value
        ? Number(discountItem?.value.replaceAll('%', '')) / 100
        : 0;
      const { tariffDaysInPromotion } = getDaysInPromotionCount(
        calendarData,
        sectionDiscount,
        selectedTariffType,
        timeZone,
        weekendDays
      );
      const isDiscountExist =
        tariffDaysInPromotion && Object.keys(tariffDaysInPromotion).length > 0 && discount;
      tariffSaleData = {
        promotion: discount,
        isPromotion: isDiscountExist ? false : null,
        daysInPromotion: tariffDaysInPromotion,
      };
    }
  }

  if (tariffName && sectionPromotion) {
    const promotionItem = sectionPromotion.customRates.find(
      item => (item.name = tariffName) && customRateId === item.customRateId
    );
    if (promotionItem?.checked) {
      const promotion = promotionItem.value
        ? Number(promotionItem.value.replaceAll('%', '')) / 100
        : 0;
      const { tariffDaysInPromotion } = getDaysInPromotionCount(
        calendarData,
        sectionPromotion,
        selectedTariffType,
        timeZone,
        weekendDays
      );
      const isPromotionExist =
        tariffDaysInPromotion && Object.keys(tariffDaysInPromotion).length > 0 && promotion;
      tariffSaleData = {
        promotion,
        isPromotion: isPromotionExist ? true : null,
        daysInPromotion: tariffDaysInPromotion,
      };
    }
  }

  return tariffSaleData;
};

const parseTariffPrices = (tariffPricesRaw = {}) => {
  const resultTariffKeys = [...tariffKeys, 'cost', 'helpValue'];
  const tariffPrices = {};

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
  weekendDays,
  isNotFishing
) => {
  const { tariffDaysInPromotion, objectDaysInPromotion } = getDaysInPromotionCount(
    calendarData,
    promotions,
    selectedTariffType,
    timeZone,
    weekendDays
  );
  const { cost } = promotions;
  const filteredPromotions = {};

  for (const key of tariffKeys) {
    const promotion = tariffDaysInPromotion ? promotions[key] : null;
    const resultPromotion = {
      promotion: promotion ? promotion.replaceAll('%', '') / 100 : 0,
      daysInPromotion: tariffDaysInPromotion,
    };
    filteredPromotions[key] = resultPromotion;
  }
  const resultObjectPromotion = {
    promotion: cost ? cost.replaceAll('%', '') / 100 : 0,
    daysInPromotion: isNotFishing ? tariffDaysInPromotion : objectDaysInPromotion,
  };
  filteredPromotions.cost = resultObjectPromotion;
  return filteredPromotions;
};

const calculateResultTariffPrice = (
  tariffPrice,
  allSelectedDays,
  weekendChargeRaw = 0,
  selectedWeekendDays = 0,
  tariffSale = { promotion: 0 }
) => {
  const weekendCharge = weekendChargeRaw || 0;
  const selectedWorkDays = allSelectedDays - selectedWeekendDays;
  let priceForWorkDaysWithoutPromotion = tariffPrice * selectedWorkDays;
  const priceWithWeekendCharge = tariffPrice + tariffPrice * weekendCharge;
  let priceForWeekDaysWithoutPromotion = priceWithWeekendCharge * selectedWeekendDays;

  const tariffPromotion = tariffSale.promotion ?? 0;
  if (tariffPromotion && tariffSale.daysInPromotion) {
    const afterSalePrice = tariffPrice - tariffPrice * tariffPromotion;
    const { weekendDaysCount: promotionWeekendDaysCount, workDaysCount: promotionWorkDaysCount } =
      tariffSale.daysInPromotion;
    const workDaysWithoutPromotion = selectedWorkDays - promotionWorkDaysCount;
    const weekendDaysWithoutPromotion = selectedWeekendDays - promotionWeekendDaysCount;

    const priceForWorkDaysWithPromotion = afterSalePrice * promotionWorkDaysCount;
    priceForWorkDaysWithoutPromotion = tariffPrice * workDaysWithoutPromotion;
    const priceForWeekDaysWithPromotion =
      (afterSalePrice + afterSalePrice * weekendCharge) * promotionWeekendDaysCount;
    priceForWeekDaysWithoutPromotion =
      (tariffPrice + tariffPrice * weekendCharge) * weekendDaysWithoutPromotion;

    return (
      priceForWorkDaysWithPromotion +
      priceForWorkDaysWithoutPromotion +
      priceForWeekDaysWithPromotion +
      priceForWeekDaysWithoutPromotion
    );
  }
  return priceForWorkDaysWithoutPromotion + priceForWeekDaysWithoutPromotion;
};

export {
  calculateResultTariffPrice,
  getCustomTariffDiscountAndPromotion,
  getDaysInPromotionCount,
  getPromotionOrDiscount,
  getTotalPrice,
  getWeekendIntervals,
  isServiceOrRestSelected,
  parsePromotionsAndDiscounts,
  parseTariffPrices,
};
