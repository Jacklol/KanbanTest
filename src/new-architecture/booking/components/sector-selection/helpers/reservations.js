import { getHours, isAfter, set } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';

import {
  LocationTypes,
  PeriodType,
  ReservetionsTypes,
} from '@/new-architecture/booking/constants/types';

const addReservationIfTodayTariffEnded = (
  currentReservations,
  selectedTariff,
  locationSelected,
  selectedSector,
  timeZone,
) => {
  const todayInObjectTime = toZonedTime(new Date(), timeZone);
  const selectedSection = locationSelected?.prices.find(
    item => item.id === selectedSector?.priceId,
  );
  const { periodStart, periodEnd } =
    selectedSection?.rates?.find(item => item.type === selectedTariff) || {};
  if (periodStart && periodEnd) {
    const tariffEndPeriod = set(todayInObjectTime, {
      hours: periodEnd.slice(0, 2),
      minutes: periodEnd.slice(-2),
      seconds: '00',
    });
    if (isAfter(todayInObjectTime, tariffEndPeriod)) {
      const tariffStartPeriod = set(todayInObjectTime, {
        hours: periodStart.slice(0, 2),
        minutes: periodStart.slice(-2),
        seconds: '00',
      });

      const reservationForToday = {
        id: selectedSector?.id,
        startDate: tariffStartPeriod.toISOString(),
        endDate: tariffEndPeriod.toISOString(),
        type: ReservetionsTypes.DEFAULT,
      };
      const newReservations = [...currentReservations];
      newReservations.push(reservationForToday);
      return newReservations;
    }
  }
  return currentReservations;
};

const parseReservationsForCorrectTimezone = (currentReservations, timeZone) =>
  currentReservations?.map(reservation => {
    const { startDate, endDate } = reservation;
    if (startDate && endDate) {
      const parsedStartDate = toZonedTime(startDate, timeZone).toString();
      const parsedEndDate = toZonedTime(endDate, timeZone).toString();
      return {
        ...reservation,
        startDate: parsedStartDate,
        endDate: parsedEndDate,
      };
    }
  });

const parseReservationsForIntersectionWithService = (currentReservations, currentPageType) => {
  if (currentPageType === LocationTypes.SERVICE) {
    return currentReservations?.filter(
      reservation => reservation.sections[0].type === LocationTypes.SERVICE,
    );
  }
  if (currentPageType === LocationTypes.FISHING || currentPageType === LocationTypes.REST) {
    return currentReservations?.filter(
      reservation =>
        reservation.sections[0].type === LocationTypes.FISHING ||
        reservation.sections[0].type === LocationTypes.REST,
    );
  }
};

const addGapForHourTariff = (currentReservations, currentTariff) => {
  const gap = 1;
  if (currentTariff === PeriodType.HOUR) {
    return currentReservations?.map(reservation => {
      if (reservation?.priceRate?.type === PeriodType.HOUR) {
        const { startDate, endDate } = reservation;
        const startHour = getHours(startDate);
        const endHour = getHours(endDate);
        const newStartHour = startHour === 0 ? 24 - gap : startHour - gap;
        const newEndHour = endHour === 23 ? gap : endHour + gap;
        const newStartDate = set(startDate, { hours: newStartHour });
        const newEndDate = set(endDate, { hours: newEndHour });
        return {
          ...reservation,
          startDate: newStartDate.toString(),
          endDate: newEndDate.toString(),
        };
      }
      return reservation;
    });
  }
  return currentReservations;
};

export {
  addGapForHourTariff,
  addReservationIfTodayTariffEnded,
  parseReservationsForCorrectTimezone,
  parseReservationsForIntersectionWithService,
};
