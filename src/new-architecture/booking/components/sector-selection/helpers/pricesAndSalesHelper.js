import {
  addDays,
  areIntervalsOverlapping,
  eachDayOfInterval,
  getDay,
  getOverlappingDaysInIntervals,
  isWithinInterval,
} from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import moment from 'moment/moment';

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
  locationSelectedType,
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
  if (!promotion?.promotion) {
    return { sale: discount, isPromotion: false };
  }
  return { sale: promotion, isPromotion: true };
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
      // eslint-disable-next-line sonarjs/no-duplicated-branches
    } else if (currentIsWeekend && !nextIsWeekend) {
      weekendDaysCount++;
    }
  }

  return weekendDaysCount;
};

const isSelectedSingleDay = (startDate, endDate) => {
  const compareStartDate = moment(startDate).startOf('day').toString();
  const compareEndDate = moment(endDate).startOf('day').toString();
  return compareStartDate === compareEndDate;
};

const parsePromotionEndDate = (endDate, selectedTariffType) => {
  let resultDate = endDate;
  // Если выбранный тариф сутки\ночь, то если выбрана дата с 16 по 17, а акция\скидка заканчивается 16, то все равно необходимо применять акцию\скидку
  if (selectedTariffType === PeriodType.TWHOUR || selectedTariffType === PeriodType.NIGHT) {
    resultDate = moment(endDate).add(1, 'day').toString();
  }
  return resultDate;
};

const getDaysInPromotionCountHelper = (
  startDate,
  endDate,
  promotionStartDate,
  promotionEndDate,
  weekendDays,
  selectedTariffType,
) => {
  const selectedCalendarInterval = { start: startDate, end: endDate };
  const parsedPromotionEndDate = parsePromotionEndDate(promotionEndDate, selectedTariffType);
  const promotionInterval = {
    start: promotionStartDate,
    end: parsedPromotionEndDate,
  };
  let weekendDaysCount = 0;
  const isPromotionExistInSelectedInterval = areIntervalsOverlapping(
    selectedCalendarInterval,
    promotionInterval,
  );
  const isStartOfSelectedPeriodInPromotion = isWithinInterval(startDate, promotionInterval);
  const isEndOfSelectedPeriodInPromotion = isWithinInterval(endDate, promotionInterval);
  const isEndOfSelectedPeriodIsEndOfPromotion = parsedPromotionEndDate === endDate;
  const isStartOfSelectedPeriodIsEndOfPromotion = parsedPromotionEndDate === startDate;
  console.log('debug start', {
    promotionInterval,
    promotionStartDate,
    promotionEndDate,
    selectedCalendarInterval,
    parsedPromotionEndDate,
    isStartOfSelectedPeriodInPromotion,
    isEndOfSelectedPeriodInPromotion,
    isEndOfSelectedPeriodIsEndOfPromotion,
    isStartOfSelectedPeriodIsEndOfPromotion,
    isPromotionExistInSelectedInterval,
  });
  // Если выбранный период полностью входит в период акции (например выбанный период с 10 по 20, а акция с 1 по 31)
  if (isStartOfSelectedPeriodInPromotion && isEndOfSelectedPeriodInPromotion) {
    weekendDaysCount = getWeekendIntervals(startDate, endDate, weekendDays);
  }
  // Если старт выбранного периода входит в период акции, а конец выбранного периода не входит в период акции
  else if (
    isStartOfSelectedPeriodInPromotion &&
    !isEndOfSelectedPeriodInPromotion &&
    !isStartOfSelectedPeriodIsEndOfPromotion
  ) {
    weekendDaysCount = getWeekendIntervals(startDate, parsedPromotionEndDate, weekendDays);
  }
  // Если старт выбранного периода не входит в период акции, а конец выбранного периода входит в период акции
  else if (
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
  console.log('debug getDaysInPromotionCountHelper', {
    sas: {
      workDaysCount,
      weekendDaysCount,
    },
  });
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
  weekendDays,
) => {
  console.log('call');
  const { startDate, endDate } = calendarData;
  const { periodStart, periodEnd, objectPeriodStart, objectperiodEnd } = promotions;
  let compareStartDate = startDate;
  let compareEndDate = endDate;
  let comparePeriodStart = toZonedTime(periodStart, timeZone);
  let comparePeriodEnd = toZonedTime(periodEnd, timeZone);
  let compareObjectPeriodStart = toZonedTime(objectPeriodStart, timeZone);
  let compareObjectPeriodEnd = toZonedTime(objectperiodEnd, timeZone);
  if (selectedTariffType !== PeriodType.HOUR) {
    compareStartDate = moment(startDate).startOf('day').toString();
    compareEndDate = moment(compareEndDate).startOf('day').toString();
    comparePeriodStart = moment(comparePeriodStart).startOf('day').toString();
    comparePeriodEnd = moment(comparePeriodEnd).startOf('day').toString();
    compareObjectPeriodStart = moment(compareObjectPeriodStart).startOf('day').toString();
    compareObjectPeriodEnd = moment(compareObjectPeriodEnd).startOf('day').toString();
  }
  const tariffDaysInPromotion = getDaysInPromotionCountHelper(
    compareStartDate,
    compareEndDate,
    comparePeriodStart,
    comparePeriodEnd,
    weekendDays,
    selectedTariffType,
  );
  const objectDaysInPromotion = getDaysInPromotionCountHelper(
    compareStartDate,
    compareEndDate,
    compareObjectPeriodStart,
    compareObjectPeriodEnd,
    weekendDays,
    selectedTariffType,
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
  weekendDays,
) => {
  const customTariff = filterData.configTariff.custumTarifData.item;
  const tariffName = customTariff.checked && customTariff.name;

  const selectedTariffType = filterData?.seletedTariff?.type;

  let tariffSaleData = {
    promotion: 0,
    isPromotion: null,
    daysInPromotion: 0,
  };

  if (tariffName && sectionDiscount) {
    const discountItem = sectionDiscount.customRates.find(
      // eslint-disable-next-line no-return-assign, no-param-reassign
      item => (item.name = tariffName) && customRateId === item.customRateId,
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
        weekendDays,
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
      // eslint-disable-next-line no-return-assign, no-param-reassign
      item => (item.name = tariffName) && customRateId === item.customRateId,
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
        weekendDays,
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
  weekendDays,
  isNotFishing,
) => {
  const { tariffDaysInPromotion, objectDaysInPromotion } = getDaysInPromotionCount(
    calendarData,
    promotions,
    selectedTariffType,
    timeZone,
    weekendDays,
  );
  const { cost } = promotions;
  const filteredPromotions = {};
  // eslint-disable-next-line no-restricted-syntax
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
  // console.log('filt', tariffDaysInPromotion, objectDaysInPromotion);
  filteredPromotions.cost = resultObjectPromotion;
  return filteredPromotions;
};

const calculateResultTariffPrice = (
  tariffPrice,
  allSelectedDays,
  weekendChargeRaw = 0,
  selectedWeekendDays = 0,
  tariffSale = { promotion: 0 },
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
