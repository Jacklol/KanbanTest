import {
  addDays,
  areIntervalsOverlapping,
  getDay,
  isEqual,
  isSameDay,
  isValid,
  isWithinInterval,
  set,
} from 'date-fns';

import { removeTimeFromDate } from '@/new-architecture/booking/components/sector-selection/components/calendars/dateSearch/helpers';
import { isObjectAvailabilityReservation } from '@/new-architecture/booking/components/sector-selection/helpers/reservations';

const noTime = date => new Date(date?.getFullYear?.(), date?.getMonth?.(), date?.getDate?.());

const getHoursOrMinutesFromTime = time => time?.split?.(':')?.map?.(Number) || [];

const isDayDisabledBecauseNotAllowed = (date, disabledDays) =>
  !!disabledDays?.includes(getDay(date));

export const getStartTimeAndEndTimeParsed = (periodStart, periodEnd) => ({
  startHours: periodStart?.slice(0, 2) || '00',
  startMinutes: periodStart?.slice(-2) || '00',
  endHours: periodEnd?.slice(0, 2) || '00',
  endMinutes: periodEnd?.slice(-2) || '00',
});

const getIntervalForDate = (date, isNextDay, periodStart, periodEnd) => {
  const { startHours, startMinutes, endHours, endMinutes } = getStartTimeAndEndTimeParsed(
    periodStart,
    periodEnd
  );
  return {
    start: set(date, {
      hours: startHours,
      minutes: startMinutes,
    }),
    end: addDays(
      set(date, {
        hours: endHours,
        minutes: endMinutes,
      }),
      isNextDay ? 1 : 0
    ),
  };
};

const isAllDayDisabledForHourTariff = (
  date,
  eventInterval,
  startTimeForHourTariff,
  endTimeForHourTariff
) => {
  if (startTimeForHourTariff && endTimeForHourTariff) {
    const selectedInterval = getIntervalForDate(
      date,
      false,
      startTimeForHourTariff,
      endTimeForHourTariff
    );
    return (
      isWithinInterval(selectedInterval.start, eventInterval) &&
      isWithinInterval(selectedInterval.end, eventInterval)
    );
  }
  return false;
};

const isDayDisabledForHourTariff = (
  date,
  currentEvents,
  isNextDay,
  periodStart,
  periodEnd,
  startTimeForHourTariff,
  endTimeForHourTariff
) =>
  currentEvents.some(
    ({ canBookFirstDay, canBookLastDay, startDate, endDate, subType, isSportOrPause }) => {
      const eventInterval = {
        start: canBookFirstDay ? startDate : noTime(startDate),
        end: canBookLastDay ? endDate : noTime(addDays(endDate, 1)),
      };
      let selectedInterval = null;
      if (isObjectAvailabilityReservation(subType)) {
        selectedInterval = getIntervalForDate(date, isNextDay, '00:00', '00:00');
        return areIntervalsOverlapping(selectedInterval, eventInterval);
      }
      if (periodStart && periodEnd) {
        selectedInterval = getIntervalForDate(date, isNextDay, periodStart, periodEnd);
        return areIntervalsOverlapping(selectedInterval, eventInterval);
      }
      if (isSportOrPause) {
        selectedInterval = getIntervalForDate(date, isNextDay, '00:00', '00:00');
        const isDateIsAStartOfSportOrPause = isSameDay(date, startDate);
        const isDateIsAnEndOfSportOrPause = isSameDay(date, endDate);
        const isDateIsAStartOrEndOfSportOrPause =
          isDateIsAStartOfSportOrPause || isDateIsAnEndOfSportOrPause;
        if (isDateIsAStartOrEndOfSportOrPause) return true;
        return areIntervalsOverlapping(selectedInterval, eventInterval);
      }

      return isAllDayDisabledForHourTariff(
        date,
        eventInterval,
        startTimeForHourTariff,
        endTimeForHourTariff
      );
    }
  );

const isDayDisabledForHourTariffInDateSearch = (
  date,
  currentEvents,
  isNextDay,
  startAndEndTariffPeriodsForSectors,
  periodStart,
  periodEnd
) =>
  Array.isArray(startAndEndTariffPeriodsForSectors) &&
  startAndEndTariffPeriodsForSectors?.every(
    ({ sector, periodStart: realPeriodStart, periodEnd: realPeriodEnd }) => {
      const eventsForCurrentSector = currentEvents.filter(event => event.sector === sector);
      return isDayDisabledForHourTariff(
        date,
        eventsForCurrentSector,
        isNextDay,
        periodStart,
        periodEnd,
        realPeriodStart,
        realPeriodEnd
      );
    }
  );

const isDayDisabledForAnyTariffExceptHourInDateSearch = (
  date,
  currentEvents,
  isNextDay,
  startAndEndTariffPeriodsForSectors,
  isNightTariff,
  isTWHourTariff
) => {
  if (Array.isArray(startAndEndTariffPeriodsForSectors)) {
    if (currentEvents.every(event => event?.isFreeZoneOrIsIce))
      return currentEvents.length >= currentEvents?.[0]?.allowanceFreeZoneNumber;

    return startAndEndTariffPeriodsForSectors?.every(({ periodStart, periodEnd, sector }) => {
      const selectedInterval = getIntervalForDate(date, isNextDay, periodStart, periodEnd);
      const eventsForCurrentSector = currentEvents.filter(
        event => event.sector === sector || event.intersected
      );
      return eventsForCurrentSector.some(
        ({
          canBookFirstDay,
          canBookLastDay,
          startDate,
          endDate,
          isSportOrPause,
          lastDay,
          firstDay,
          isSportOrPausePage,
        }) => {
          const eventInterval = {
            start: canBookFirstDay ? startDate : noTime(startDate),
            end: canBookLastDay ? endDate : noTime(addDays(endDate, 1)),
          };
          if (isSportOrPause) {
            const noTimeEventInterval = { start: noTime(startDate), end: noTime(endDate) };
            const isDateIsAStartOfSportOrPause = isSameDay(date, noTimeEventInterval.start);
            const isDateIsBeforeSportOrPause = isSameDay(
              addDays(date, 1),
              noTimeEventInterval.start
            );
            const isDateIsAnEndOfSportOrPause = isSameDay(date, noTimeEventInterval.end);
            const isDateIsAStartOrEndOfSportOrPause =
              isDateIsAStartOfSportOrPause || isDateIsAnEndOfSportOrPause;

            if (isSameDay(selectedInterval.end, eventInterval.start)) return true;
            if ((isNightTariff && isDateIsAnEndOfSportOrPause && lastDay) || isSportOrPausePage) {
              return areIntervalsOverlapping(selectedInterval, eventInterval);
            }
            if (
              ((isNightTariff || isTWHourTariff) && isDateIsBeforeSportOrPause && firstDay) ||
              isSportOrPausePage
            ) {
              return areIntervalsOverlapping(selectedInterval, eventInterval);
            }
            if (
              !isDateIsAStartOrEndOfSportOrPause &&
              !isWithinInterval(date, noTimeEventInterval)
            ) {
              return false;
            }
            return true;
          }
          return areIntervalsOverlapping(selectedInterval, eventInterval, { inclusive: false });
        }
      );
    });
  }
};

const isDayDisabledForAnyTariffExceptHour = (
  date,
  currentEvents,
  isNextDay,
  periodStart,
  periodEnd,
  isNightTariff,
  isTWHourTariff,
  selectedSector
) => {
  const selectedInterval = getIntervalForDate(
    date,
    isNextDay,
    periodStart || '00:00',
    periodEnd || '00:00'
  );

  return currentEvents.some(
    ({
      canBookFirstDay,
      canBookLastDay,
      startDate,
      endDate,
      isFreeZoneOrIsIce,
      isSportOrPause,
      lastDay,
      firstDay,
      isSportOrPausePage,
    }) => {
      const eventInterval = {
        start: canBookFirstDay ? startDate : noTime(startDate),
        end: canBookLastDay ? endDate : noTime(addDays(endDate, 1)),
      };

      if (isFreeZoneOrIsIce || currentEvents.every(event => event?.isFreeZoneOrIsIce)) {
        const currentIceEvents = currentEvents.filter(event => event.isFreeZoneOrIsIce);

        const selectedStartDateWithoutTime = removeTimeFromDate(selectedInterval.start);
        const selectedEndDateWithoutTime = removeTimeFromDate(selectedInterval.end);

        return (
          currentIceEvents.length >= currentEvents?.[0]?.allowanceFreeZoneNumber &&
          currentIceEvents.every(event => {
            const eventInterval = {
              start: canBookFirstDay ? event?.startDate : noTime(event?.startDate),
              end: canBookLastDay ? event?.endDate : noTime(addDays(event?.endDate, 1)),
            };
            return (
              areIntervalsOverlapping(
                { start: selectedStartDateWithoutTime, end: selectedEndDateWithoutTime },
                eventInterval
              ) || isSameDay(selectedStartDateWithoutTime, eventInterval.start)
            );
          })
        );
      }
      if (isSportOrPause) {
        const noTimeEventInterval = { start: noTime(startDate), end: noTime(endDate) };
        const isDateIsAStartOfSportOrPause = isSameDay(date, noTimeEventInterval.start);
        const isDateIsBeforeSportOrPause = isSameDay(addDays(date, 1), noTimeEventInterval.start);
        const isDateIsAnEndOfSportOrPause = isSameDay(date, noTimeEventInterval.end);
        const isDateIsAStartOrEndOfSportOrPause =
          isDateIsAStartOfSportOrPause || isDateIsAnEndOfSportOrPause;

        if ((isNightTariff && isDateIsAnEndOfSportOrPause && lastDay) || isSportOrPausePage) {
          return areIntervalsOverlapping(selectedInterval, eventInterval);
        }
        if (
          ((isNightTariff || isTWHourTariff) && isDateIsBeforeSportOrPause && firstDay) ||
          isSportOrPausePage
        ) {
          return areIntervalsOverlapping(selectedInterval, eventInterval);
        }
        if (isSameDay(selectedInterval.end, eventInterval.start)) return true;
        if (!isDateIsAStartOrEndOfSportOrPause && !isWithinInterval(date, noTimeEventInterval)) {
          return false;
        }
        return true;
      }
      return areIntervalsOverlapping(selectedInterval, eventInterval);
    }
  );
};

const isDayDisabledBecauseReservation = (
  date,
  currentEvents,
  isNextDay,
  periodStart,
  periodEnd,
  isHourTariff,
  isNightTariff,
  isTWHourTariff,
  startAndEndTariffPeriodsForSectors,
  isDateSearch,
  startTimeForHourTariff,
  endTimeForHourTariff,
  selectedSector
) => {
  if (isValid(date)) {
    if (isDateSearch) {
      if (isHourTariff) {
        return isDayDisabledForHourTariffInDateSearch(
          date,
          currentEvents,
          isNextDay,
          startAndEndTariffPeriodsForSectors,
          periodStart,
          periodEnd
        );
      }

      return isDayDisabledForAnyTariffExceptHourInDateSearch(
        date,
        currentEvents,
        isNextDay,
        startAndEndTariffPeriodsForSectors,
        isNightTariff,
        isTWHourTariff
      );
    }
    if (isHourTariff) {
      return isDayDisabledForHourTariff(
        date,
        currentEvents,
        isNextDay,
        periodStart,
        periodEnd,
        startTimeForHourTariff,
        endTimeForHourTariff
      );
    }
    return isDayDisabledForAnyTariffExceptHour(
      date,
      currentEvents,
      isNextDay,
      periodStart,
      periodEnd,
      isNightTariff,
      isTWHourTariff,
      selectedSector
    );
  }
  return true;
};

const isDateSelected = (date, start, end, multiple, isNextDay, isPagePauseOrSport) => {
  const isDateInSelectedInterval = isWithinInterval(date, {
    start,
    end,
  });
  if (isDateInSelectedInterval) {
    if (isPagePauseOrSport && isEqual(date, end) && !isEqual(start, end)) return false;
    if (!(multiple || isNextDay)) return true;
    if (isEqual(start, end)) return true;
    if (isEqual(date, start)) return 'start';
    if (isEqual(date, end)) return 'end';
    return 'middle';
  }
  return false;
};

export {
  getHoursOrMinutesFromTime,
  isAllDayDisabledForHourTariff,
  isDateSelected,
  isDayDisabledBecauseNotAllowed,
  isDayDisabledBecauseReservation,
  isDayDisabledForAnyTariffExceptHour,
  isDayDisabledForHourTariff,
  noTime,
};
