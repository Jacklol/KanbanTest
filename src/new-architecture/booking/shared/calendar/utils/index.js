import {
  addDays,
  areIntervalsOverlapping,
  getDay,
  isEqual,
  isValid,
  isWithinInterval,
} from 'date-fns';

import { isObjectAvailabilityReservation } from '@/new-architecture/booking/components/sector-selection/helpers/reservations';
import { PeriodType, ReservationsSubTypes } from '@/new-architecture/booking/constants/types';

const noTime = date => new Date(date?.getFullYear?.(), date?.getMonth?.(), date?.getDate?.());

const getHoursOrMinutesFromTime = time => time?.split?.(':')?.map?.(Number) || [];

const isDayDisabledBecauseNotAllowed = (date, disabledDays) =>
  !!disabledDays?.includes(getDay(date));

const isDayDisabledForAnyTariffExceptHour = (
  date,
  currentEvents,
  isNextDay,
  startHours,
  startMinutes,
  endHours,
  endMinutes,
) =>
  currentEvents.some(event => {
    const selectedInterval = {
      start: new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
        startHours,
        startMinutes,
      ),
      end: addDays(
        new Date(date.getFullYear(), date.getMonth(), date.getDate(), endHours, endMinutes),
        isNextDay ? 1 : 0,
      ),
    };

    const eventInterval = {
      start: event.canBookFirstDay ? event.startDate : noTime(event.startDate),
      end: event.canBookLastDay ? event.endDate : noTime(addDays(event.endDate, 1)),
    };
    /*    console.log(
      'sas',
      eventInterval,
      selectedInterval,
      areIntervalsOverlapping(selectedInterval, eventInterval),
    ); */
    return areIntervalsOverlapping(selectedInterval, eventInterval);
  });

const isDayDisabledForHourTariff = (
  date,
  currentEvents,
  isNextDay,
  startHours,
  startMinutes,
  endHours,
  endMinutes,
) =>
  currentEvents.some(event => {
    const eventInterval = {
      start: event.canBookFirstDay ? event.startDate : noTime(event.startDate),
      end: event.canBookLastDay ? event.endDate : noTime(addDays(event.endDate, 1)),
    };
    if (isObjectAvailabilityReservation(event.subType)) {
      const selectedInterval = {
        start: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, 0),
        end: addDays(
          new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, 0),
          isNextDay ? 1 : 0,
        ),
      };

      return areIntervalsOverlapping(selectedInterval, eventInterval);
    }
    if (event.subType === ReservationsSubTypes.HOUR && startHours && endHours) {
      const selectedInterval = {
        start: new Date(
          date.getFullYear(),
          date.getMonth(),
          date.getDate(),
          startHours,
          startMinutes,
        ),
        end: addDays(
          new Date(date.getFullYear(), date.getMonth(), date.getDate(), endHours, endMinutes),
          isNextDay ? 1 : 0,
        ),
      };
      return areIntervalsOverlapping(selectedInterval, eventInterval);
    }
    return false;
  });

const isDayDisabledBecauseReservation = (
  date,
  currentEvents,
  isNextDay,
  startHours,
  startMinutes,
  endHours,
  endMinutes,
  selectedTariffType,
) => {
  if (isValid(date)) {
    if (selectedTariffType === PeriodType.HOUR) {
      return isDayDisabledForHourTariff(
        date,
        currentEvents,
        isNextDay,
        startHours,
        startMinutes,
        endHours,
        endMinutes,
      );
    }
    return isDayDisabledForAnyTariffExceptHour(
      date,
      currentEvents,
      isNextDay,
      startHours,
      startMinutes,
      endHours,
      endMinutes,
    );
  }
  return true;
};

const isDateSelected = (date, start, end, multiple, isNextDay) => {
  const isDateInSelectedInterval = isWithinInterval(date, {
    start,
    end,
  });
  if (isDateInSelectedInterval) {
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
  isDateSelected,
  isDayDisabledBecauseNotAllowed,
  isDayDisabledBecauseReservation,
  isDayDisabledForAnyTariffExceptHour,
  isDayDisabledForHourTariff,
  noTime,
};
