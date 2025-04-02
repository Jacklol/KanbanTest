import { addDays, areIntervalsOverlapping, getDay } from 'date-fns';

import { PeriodType } from '@/new-architecture/booking/constants/types';

const noTime = date => new Date(date?.getFullYear?.(), date?.getMonth?.(), date?.getDate?.());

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
    return areIntervalsOverlapping(selectedInterval, eventInterval);
  });

const isDayDisabledForHourTariff = (date, currentEvents, isNextDay) =>
  currentEvents.some(event => {
    if (event?.isObjectAvailabilityReservation) {
      const selectedInterval = {
        start: new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, 0),
        end: addDays(
          new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, 0),
          isNextDay ? 1 : 0,
        ),
      };

      const eventInterval = {
        start: event.canBookFirstDay ? event.startDate : noTime(event.startDate),
        end: event.canBookLastDay ? event.endDate : noTime(addDays(event.endDate, 1)),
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
  if (selectedTariffType === PeriodType.HOUR) {
    return isDayDisabledForHourTariff(date, currentEvents, isNextDay);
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
};

export {
  isDayDisabledBecauseNotAllowed,
  isDayDisabledBecauseReservation,
  isDayDisabledForAnyTariffExceptHour,
  isDayDisabledForHourTariff,
  noTime,
};
