/* eslint-disable unicorn/no-array-for-each */
import moment from 'moment';
import { differenceInDays, areIntervalsOverlapping } from 'date-fns';
import {
  PeriodType,
  LocationTypes,
  IconsType,
  placeTypes,
  SORT_TYPES,
  FORMAT_TIME,
} from '../../constants';
import {
  mapSectorToFields,
  iconModeHelper,
  parsePromotionsAndDiscounts,
  parseTariffPrices,
  getPromotionOrDiscount,
  calculateResultTariffPrice,
  getCustomTariffDiscountAndPromotion,
  getTotalPrice,
  getWeekendIntervals,
} from '../../utils';

// Get number of guests or services based on location type
export const getCounterGuestsValue = (filterData, locationSelected) => {
  if (
    locationSelected?.type === LocationTypes.FISHING ||
    locationSelected?.type === LocationTypes.REST
  ) {
    return Number(filterData.counterGuests);
  }
  if (locationSelected?.type === LocationTypes.SERVICE) {
    return Number(filterData.counterService);
  }
  return 1;
};

// Match sector against active filter icons
export const isSectorMatchingFilters = (section, filterData, locations, selectedLocationId) => {
  if (!filterData?.activeFilters?.length) return true;
  for (const element of filterData.activeFilters) {
    const names = section.place?.flatMap(p => p.name) ?? [];
    const conditions = [
      ...(section.objects ?? []),
      ...names,
      ...(section.direction ?? []),
      ...(section.services ?? []),
    ];
    // legacy shore group
    if (
      conditions.length === 1 &&
      element === IconsType.SHORE.icon.props.type &&
      [placeTypes.BRIDGE, placeTypes.PONTOON, placeTypes.ENGLISH, placeTypes.WILD].includes(
        conditions[0],
      )
    ) {
      return true;
    }
    const icon = iconModeHelper(mapSectorToFields(section, locations, selectedLocationId));
    if (filterData.activeFilters.includes(icon)) {
      return true;
    }
  }
  return false;
};

// Validate sector tariff config for fishing
export const sectorHasFilterDataTarif = (section, filterData, locationSelected) => {
  if (locationSelected?.type !== LocationTypes.FISHING) return true;
  const rate = section.rates.find(r => r.type === filterData.seletedTariff.type);
  const cfg = filterData.configTariff;
  if (cfg.isCaughtValue) return rate?.isCaught === true;
  if (cfg.withNorm) return rate?.isWithNorm === true;
  if (cfg.withoutNorm) return rate?.isWithoutNorm === true;
  if (cfg.custumTarifData instanceof Object) {
    const hasCustom = rate?.customRates?.length > 0;
    return hasCustom === cfg.custumTarifData.checked;
  }
  return true;
};

// Split a time interval into hourly slots, skipping past slots if today
export const splitInterval = (start, end, step, calendarData) => {
  const result = [];
  let startM = moment(start, FORMAT_TIME);
  let endM = moment(end, FORMAT_TIME);
  if (!startM.isValid() || !endM.isValid()) return result;
  if (startM.isAfter(endM)) [startM, endM] = [endM, startM];
  if (start === end) {
    const prevHour = startM.get('hours') === 0 ? 23 : startM.get('hours') - 1;
    endM.set({ hour: prevHour, minute: 59 });
  }
  const selectedDay = calendarData.startDate
    ? moment(calendarData.startDate).startOf('day')
    : moment().startOf('day');
  const isToday = selectedDay.isSame(moment().startOf('day'), 'day');
  const now = moment();

  for (let m = startM.clone(); m.isBefore(endM); m.add(step, 'hours')) {
    const next = m.clone().add(step, 'hours');
    if (isToday) {
      if (m.diff(now, 'minutes') >= 60) {
        result.push({ start: m.format(FORMAT_TIME), end: next.format(FORMAT_TIME) });
      }
    } else {
      result.push({ start: m.format(FORMAT_TIME), end: next.format(FORMAT_TIME) });
    }
  }
  return result;
};

// Calculate number of days (or hours for TWHOUR) between dates
const getCounterDaysDifference = (startDate, endDate, tariffType) => {
  if (!startDate || !endDate) return 1;
  const days = differenceInDays(endDate, startDate) + 1;
  if (tariffType === PeriodType.TWHOUR) {
    const s = moment(startDate),
      e = moment(endDate);
    const sameTime = s.isSame(e, 'second');
    return sameTime ? e.diff(s, 'days') : e.diff(s, 'days') + 1;
  }
  return days;
};

// Main filter & map function
export function getFilteredSectors({
  sections,
  filterData,
  locations,
  selectedLocationId,
  locationSelected,
  calendarData,
  selectedSector,
  objectReservations,
  sortSelectedValue,
  isObjectSearch,
  timeZone,
}) {
  const sectors = [];
  const counterGuests = getCounterGuestsValue(filterData, locationSelected);
  const weekendDays = locationSelected?.allowanceSectionGroups?.[0]?.weekends || [];
  const reservations = objectReservations?.data ?? [];

  sections.forEach(section => {
    if (
      isSectorMatchingFilters(section, filterData, locations, selectedLocationId) &&
      sectorHasFilterDataTarif(section, filterData, locationSelected)
    ) {
      const priceBlock = locationSelected.prices.find(p => p.id === section.priceId);
      const selectedPrice = priceBlock?.rates.find(r => r.type === filterData.seletedTariff.type);
      const base = mapSectorToFields(section, locations, selectedLocationId);

      // Weekend charges
      let objWeekendCharge = 0;
      let rateWeekendCharge = 0;
      const weekendCount = getWeekendIntervals(
        calendarData.startDate,
        calendarData.endDate,
        weekendDays,
      );
      if (weekendCount > 0) {
        if (selectedPrice.objectWeekendExtraCharge != null)
          objWeekendCharge = Number(selectedPrice.objectWeekendExtraCharge.replace('%', '')) / 100;
        if (selectedPrice.weekendExtraCharge != null)
          rateWeekendCharge = Number(selectedPrice.weekendExtraCharge.replace('%', '')) / 100;
      }

      // Day counter
      const daysCount = getCounterDaysDifference(
        calendarData.startDate,
        calendarData.endDate,
        filterData.seletedTariff.type,
      );

      // Promotions & discounts
      const promoRates =
        locationSelected.promotions.find(p => p.sections.some(s => s.id === section.id))?.rates ??
        [];
      const discRates =
        locationSelected.discounts.find(d => d.id === section.discountId)?.rates ?? [];
      const promoRate = promoRates.find(r => r.type === filterData.seletedTariff.type);
      const discRate = discRates.find(r => r.type === filterData.seletedTariff.type);

      const cfg = filterData.configTariff;
      const fishingMode = !(
        cfg.custumTarifData ||
        cfg.isCaughtValue ||
        cfg.withNorm ||
        cfg.withoutNorm
      );

      const promoVals = parsePromotionsAndDiscounts(
        calendarData,
        promoRate,
        filterData.seletedTariff.type,
        timeZone,
        weekendDays,
        fishingMode,
      );
      const discVals = parsePromotionsAndDiscounts(
        calendarData,
        discRate,
        filterData.seletedTariff.type,
        timeZone,
        weekendDays,
        fishingMode,
      );
      const tariffVals = parseTariffPrices(selectedPrice);

      // Object discount/promo
      const { sale: objSale } = getPromotionOrDiscount(promoVals.cost, discVals.cost);
      const costWithObjSale = calculateResultTariffPrice(
        tariffVals.cost,
        daysCount,
        objWeekendCharge,
        weekendCount,
        objSale,
      );

      // Tariff price
      let tariffResult = 0;
      if (cfg.custumTarifData?.checked) {
        const id = cfg.custumTarifData.item.customRateId;
        const craft = selectedPrice.customRates.find(cr => cr.customRateId === id)?.value;
        const customCfg = getCustomTariffDiscountAndPromotion(
          id,
          discRate,
          promoRate,
          filterData,
          timeZone,
          calendarData,
          weekendDays,
        );
        tariffResult = calculateResultTariffPrice(
          Number(craft),
          daysCount,
          rateWeekendCharge,
          weekendCount,
          customCfg.sale,
        );
      } else if (cfg.isCaughtValue) {
        const { sale } = getPromotionOrDiscount(promoVals.caughtValue, discVals.caughtValue);
        tariffResult = calculateResultTariffPrice(
          tariffVals.caughtValue,
          daysCount,
          rateWeekendCharge,
          weekendCount,
          sale,
        );
      } else if (cfg.withoutNorm) {
        const { sale } = getPromotionOrDiscount(
          promoVals.withoutNormValue,
          discVals.withoutNormValue,
        );
        tariffResult = calculateResultTariffPrice(
          tariffVals.withoutNormValue,
          daysCount,
          rateWeekendCharge,
          weekendCount,
          sale,
        );
      } else if (cfg.withNorm) {
        const { sale } = getPromotionOrDiscount(promoVals.withNormValue, discVals.withNormValue);
        tariffResult = calculateResultTariffPrice(
          tariffVals.withNormValue,
          daysCount,
          rateWeekendCharge,
          weekendCount,
          sale,
        );
      } else {
        const { sale } = getPromotionOrDiscount(promoVals.cost, discVals.cost);
        tariffResult = calculateResultTariffPrice(
          tariffVals.cost,
          daysCount,
          rateWeekendCharge,
          weekendCount,
          sale,
        );
      }

      // Helper cost
      const { sale: helpSale } = getPromotionOrDiscount(promoVals.helpValue, discVals.helpValue);
      const helpCost = calculateResultTariffPrice(
        tariffVals.helpValue,
        daysCount,
        rateWeekendCharge,
        weekendCount,
        helpSale,
      );
      const helpersCount = filterData.counterHelpers || 0;

      // Compose sector
      const total = getTotalPrice(
        tariffResult,
        counterGuests,
        costWithObjSale,
        helpCost,
        helpersCount,
        locationSelected.type,
      );
      base.price = Math.round(total);
      base.selectedRatesId = selectedPrice.id;
      base.priceId = section.priceId;
      base.checked = false;

      // Allowance window
      if (base.sectionAllowance?.isOpen) {
        const now = new Date(Date.now() + 10_800_000).toISOString();
        const { openStart, openEnd, isBlocked, blockStart, blockEnd } = base.sectionAllowance;
        if (now > openStart && now < openEnd) {
          if (isBlocked) {
            if (now < blockStart || now > blockEnd) sectors.push(base);
          } else {
            sectors.push(base);
          }
        }
      } else {
        sectors.push(base);
      }

      // Hourly slots
      if (filterData.seletedTariff.type === PeriodType.HOUR && selectedSector) {
        const allHourRates = locationSelected.prices
          .flatMap(p => p.rates)
          .filter(r => r.type === PeriodType.HOUR);
        const slot = allHourRates.find(r => r.groupId === selectedSector.priceId);
        const slots = splitInterval(slot.periodStart, slot.periodEnd, 1, calendarData);
        sectors.length = 0;
        slots.forEach(({ start, end }, idx) => {
          const sDate = moment(calendarData.startDate)
            .set({ hour: start.slice(0, 2), minute: 0, second: 0 })
            .toDate();
          const eDate = moment(calendarData.startDate)
            .set({ hour: Number(start.slice(0, 2)) + 1, minute: 0, second: 0 })
            .toDate();
          const { cost: dCost } = parsePromotionsAndDiscounts(
            { startDate: sDate, endDate: eDate },
            discRate,
            PeriodType.HOUR,
            timeZone,
            weekendDays,
            true,
          );
          const { cost: pCost } = parsePromotionsAndDiscounts(
            { startDate: sDate, endDate: eDate },
            promoRate,
            PeriodType.HOUR,
            timeZone,
            weekendDays,
            true,
          );
          const { sale } = getPromotionOrDiscount(pCost, dCost);
          const raw = Number(
            locationSelected.prices
              .find(p => p.id === selectedSector.priceId)
              ?.rates.find(r => r.type === PeriodType.HOUR)?.cost,
          );
          const priceH =
            calculateResultTariffPrice(raw, 1, objWeekendCharge, weekendCount, sale) *
            counterGuests;
          sectors.push({
            ...base,
            price: priceH,
            hourPromotion: pCost.daysInPromotion ? (pCost.promotion * 100).toString() : null,
            time: { start, end, id: idx },
          });
        });
      }
    }
  });

  // Sort and filter out reservations
  return sortAndFilterSectors(
    sectors,
    filterData,
    calendarData,
    reservations,
    sortSelectedValue,
    isObjectSearch,
  );
}

// Sorting & reservation filter
export const sortAndFilterSectors = (
  sectors,
  filterData,
  calendarData,
  reservations,
  sortSelectedValue,
  isObjectSearch,
) => {
  let list = [...sectors];
  if (sortSelectedValue === SORT_TYPES.DEFAULT.value) {
    list.sort((a, b) => a.id - b.id);
  }
  if (sortSelectedValue === SORT_TYPES.PRICE.value) {
    list.sort((a, b) => a.price - b.price);
  }
  if (sortSelectedValue === SORT_TYPES.CONSISTENTLY.value) {
    list.sort((a, b) => {
      if (a.place.includes('free') && !b.place.includes('free')) return -1;
      if (!a.place.includes('free') && b.place.includes('free')) return 1;
      const parse = val => {
        const m = val.match(/(\d+)(\D*)/);
        return { n: m ? Number(m[1]) : 0, t: m ? m[2] : '' };
      };
      const x = parse(a.number);
      const y = parse(b.number);
      if (x.n !== y.n) return x.n - y.n;
      return x.t.localeCompare(y.t);
    });
  }
  if (sortSelectedValue === SORT_TYPES.DISCOUNTS.value) {
    list.sort((a, b) => {
      if (a.promotion === 0 && b.promotion !== 0) return 1;
      if (a.promotion !== 0 && b.promotion === 0) return -1;
      return a.promotion - b.promotion;
    });
  }
  if (filterData.seletedTariff.type !== PeriodType.HOUR) {
    const { startDate, endDate } = calendarData;
    list = list.filter(sector => {
      const res = reservations.filter(r => r.sections.some(s => s.id === sector.id));
      if (res.length === 0) return true;
      return !res.some(r => {
        if (['CANCELLED', 'REJECTED'].includes(r.status)) return false;
        return areIntervalsOverlapping(
          { start: moment(r.startDate).toDate(), end: moment(r.endDate).toDate() },
          { start: startDate, end: endDate },
        );
      });
    });
  }
  return list;
};
