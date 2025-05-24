import {
  areIntervalsOverlapping,
  eachDayOfInterval,
  isSameDay,
  isWithinInterval,
  set,
} from 'date-fns';
import { toZonedTime } from 'date-fns-tz';

import {
  getIsSectorAvailableInCurrentInterval,
  removeTimeFromDate,
} from '@/new-architecture/booking/components/sector-selection/components/calendars/dateSearch/helpers';
import { getReservationsForSector } from '@/new-architecture/booking/components/sector-selection/helpers/getReservationsForSector';
import {
  getSectorTariffPeriod,
  isObjectAvailabilityReservation,
} from '@/new-architecture/booking/components/sector-selection/helpers/reservations';
import {
  getStartTimeAndEndTimeParsed,
  isAllDayDisabledForHourTariff,
} from '@/new-architecture/booking/shared/calendar/utils';

const getAvailableSectorsForSelectedDate = (
  calendarData,
  sectors,
  reservations,
  locationSelected,
  currentPageType,
  selectedTariffType,
  timeZone,
  isFreeZoneOrIsIce,
  freezoneAndIceReservations,
  isHourTariff,
  isPagePauseOrSportё,
) => {
  const { startDate: start, endDate: end } = calendarData;
  if (!start || !end) return [];
  const datesInInterval = eachDayOfInterval({ start, end });
  return sectors.filter(sector => {
    const isSectorAvailable = getIsSectorAvailableInCurrentInterval(sector, datesInInterval);
    if (!isSectorAvailable) return false;
    const sectorReservations = getReservationsForSector(
      reservations,
      sector,
      locationSelected,
      currentPageType,
      selectedTariffType,
      timeZone,
      isFreeZoneOrIsIce,
      freezoneAndIceReservations?.sectorsReservations,
    );
    const { periodStart, periodEnd } = getSectorTariffPeriod(
      locationSelected,
      sector,
      selectedTariffType,
    );
    for (const reservation of sectorReservations) {
      const {
        startDate: reservationStart,
        endDate: reservationEnd,
        subType,
        isSportOrPause,
      } = reservation;
      const eventInterval = { start: reservationStart, end: reservationEnd };
      if (isObjectAvailabilityReservation(subType)) {
        let dateNotAvailableBecauseAvailability = null;
        if (isHourTariff) {
          const { startHours, startMinutes, endHours, endMinutes } = getStartTimeAndEndTimeParsed(
            periodStart,
            periodEnd,
          );
          const formattedStart = set(start, {
            hours: startHours,
            minutes: startMinutes,
            seconds: 0,
          });
          const formattedEnd = set(end, {
            hours: endHours,
            minutes: endMinutes,
            seconds: 0,
          });
          const reservationInterval = { start: reservationStart, end: reservationEnd };
          dateNotAvailableBecauseAvailability =
            isWithinInterval(formattedStart, reservationInterval) &&
            isWithinInterval(formattedEnd, reservationInterval);
        } else {
          const formattedStart = removeTimeFromDate(start);
          const formattedEnd = removeTimeFromDate(end);
          const formattedReservationStart = removeTimeFromDate(reservationStart);
          const formattedReservationEnd = removeTimeFromDate(reservationEnd);
          dateNotAvailableBecauseAvailability = areIntervalsOverlapping(
            { start: formattedStart, end: formattedEnd },
            { start: formattedReservationStart, end: formattedReservationEnd },
            { inclusive: true },
          );
        }
        if (dateNotAvailableBecauseAvailability) {
          return false;
        }
      } else if (isHourTariff) {
        if (isAllDayDisabledForHourTariff(start, eventInterval, periodStart, periodEnd)) {
          return false;
        }
      } else {
        const selectedStartDateInObjectTime = toZonedTime(start, timeZone);
        const selectedEndDateInObjectTime = toZonedTime(end, timeZone);
        if (reservation?.isFreeZoneOrIsIce) {
          const selectedStartDateWithoutTime = removeTimeFromDate(selectedStartDateInObjectTime);
          const selectedEndDateWithoutTime = removeTimeFromDate(selectedEndDateInObjectTime);
          const isReservationForCurrentIntervalExist =
            areIntervalsOverlapping(
              { start: selectedStartDateWithoutTime, end: selectedEndDateWithoutTime },
              eventInterval,
            ) ||
            isSameDay(selectedStartDateWithoutTime, eventInterval.start) ||
            isSameDay(selectedEndDateWithoutTime, eventInterval.start);
          if (isReservationForCurrentIntervalExist) {
            return false;
          }
        }
        /* if (isSportOrPause) {
          const selectedStartDateWithoutTime = removeTimeFromDate(selectedStartDateInObjectTime);
          const selectedEndDateWithoutTime = removeTimeFromDate(selectedEndDateInObjectTime);
          const selectedInterval = {
            start: selectedStartDateWithoutTime,
            end: selectedEndDateWithoutTime,
          };
          console.log(
            'sel',
            selectedInterval,
            formattedReservationStart,
            formattedReservationStart,
          );
          const isDateIsAStartOfSportOrPause = isSameDay(formattedStart, formattedReservationStart);
          const isDateIsAnEndOfSportOrPause = isSameDay(formattedEnd, formattedReservationEnd);
          const isDateIsAStartOrEndOfSportOrPause =
            isDateIsAStartOfSportOrPause || isDateIsAnEndOfSportOrPause;
          if (isDateIsAStartOrEndOfSportOrPause) dateNotAvailableBecauseAvailability = true;
          dateNotAvailableBecauseAvailability = areIntervalsOverlapping(
            selectedInterval,
            eventInterval,
          );
        } */
        const { startHours, startMinutes, endHours, endMinutes } = getStartTimeAndEndTimeParsed(
          periodStart,
          periodEnd,
        );
        const dateInSectorStartTariffPeriod = set(selectedStartDateInObjectTime, {
          hours: startHours,
          minutes: startMinutes,
          seconds: 0,
        });
        const dateInSectorEndTariffPeriod = set(selectedEndDateInObjectTime, {
          hours: endHours,
          minutes: endMinutes,
          seconds: 0,
        });
        const isReservationForCurrentIntervalExist = areIntervalsOverlapping(
          { start: dateInSectorStartTariffPeriod, end: dateInSectorEndTariffPeriod },
          eventInterval,
        );
        if (isReservationForCurrentIntervalExist) {
          return false;
        }
      }
    }
    return true;
  });
};

export { getAvailableSectorsForSelectedDate };
