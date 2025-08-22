import { addYears, getHours, isAfter, set, subDays } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';

import {
  LocationTypes,
  PeriodType,
  ReservationsSubTypes,
  ReservationsTypes,
} from '@/new-architecture/booking/constants/types';

const getHoursOrMinutesFromTime = time => time?.split?.(':')?.map?.(Number) || [];

const isObjectAvailabilityReservation = reservationSubType =>
  reservationSubType === ReservationsSubTypes.BLOCK ||
  reservationSubType === ReservationsSubTypes.START ||
  reservationSubType === ReservationsSubTypes.END;

const addReservationIfTodayTariffEnded = (
  reservations,
  selectedTariff,
  locationSelected,
  selectedSector,
  timeZone
) => {
  const todayInObjectTime = toZonedTime(new Date(), timeZone);
  const selectedSection = locationSelected?.prices.find(
    item => item.id === selectedSector?.priceId
  );
  const { periodStart, periodEnd } =
    selectedSection?.rates?.find(item => item.type === selectedTariff) || {};
  if (periodStart && periodEnd) {
    const [startHours, startMinutes, endHours, endMinutes] = [
      ...getHoursOrMinutesFromTime(periodStart),
      ...getHoursOrMinutesFromTime(periodEnd),
    ];
    let parsedEndHours = endHours;
    if (selectedTariff === PeriodType.HOUR) parsedEndHours -= 2;
    const tariffEndPeriod = set(todayInObjectTime, {
      hours: parsedEndHours,
      minutes: endMinutes,
      seconds: '00',
    });
    const isNextDay = startHours * 60 + startMinutes >= endHours * 60 + endMinutes;
    if (isNextDay) return reservations;
    if (isAfter(todayInObjectTime, tariffEndPeriod)) {
      const tariffStartPeriod = set(todayInObjectTime, {
        hours: startHours,
        minutes: startMinutes,
        seconds: '00',
      });
      const reservationForToday = {
        id: selectedSector?.id,
        sector: selectedSector.number,
        startDate: tariffStartPeriod.toISOString(),
        endDate: tariffEndPeriod.toISOString(),
        type: ReservationsTypes.DEFAULT,
      };
      const newReservations = [...reservations];
      newReservations.push(reservationForToday);
      return newReservations;
    }
  }
  return reservations;
};

const parseReservationsForCorrectTimezone = (reservations, timeZone) =>
  reservations?.map(reservation => {
    const { startDate, endDate } = reservation;
    if (startDate && endDate) {
      const parsedStartDate = toZonedTime(startDate, timeZone).toISOString();
      const parsedEndDate = toZonedTime(endDate, timeZone).toISOString();

      return {
        ...reservation,
        startDate: parsedStartDate,
        endDate: parsedEndDate,
      };
    }
    return reservation;
  });

const parseReservationsForIntersectionWithService = (reservations, currentPageType) => {
  if (currentPageType === LocationTypes.SERVICE) {
    return reservations?.filter(
      reservation => reservation.sections[0].type === LocationTypes.SERVICE
    );
  }
  if (currentPageType === LocationTypes.FISHING || currentPageType === LocationTypes.REST) {
    return reservations?.filter(
      reservation =>
        reservation.sections[0].type === LocationTypes.FISHING ||
        reservation.sections[0].type === LocationTypes.REST
    );
  }
  return reservations;
};

const addGapForHourTariff = (reservations, currentTariff) => {
  const gap = 1;
  if (currentTariff === PeriodType.HOUR) {
    return reservations?.map(reservation => {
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
          startDate: newStartDate.toISOString(),
          endDate: newEndDate.toISOString(),
          subType: ReservationsSubTypes.HOUR,
        };
      }
      return reservation;
    });
  }
  return reservations;
};

const addReservationForSectorOpeningAndClosingAndBlock = (
  reservations = [],
  sector,
  locationSelected,
  timeZone
) => {
  const newReservations = [...reservations];
  const todayInObjectTime = toZonedTime(new Date(), timeZone);
  const { sectionAllowance: rawSectionAllowance } = sector || {};
  const sectionAllowanceId = rawSectionAllowance?.id;
  const sectionAllowance = locationSelected?.allowanceSectionGroups.find(
    allowanceGroup => sectionAllowanceId === allowanceGroup.id
  );
  if (sectionAllowance) {
    const parsedOpenStart = toZonedTime(sectionAllowance?.openStart, timeZone);
    const parsedOpenEnd = toZonedTime(sectionAllowance?.openEnd, timeZone);
    const parsedBlockStart = toZonedTime(sectionAllowance?.blockStart, timeZone);
    const parsedBlockEnd = toZonedTime(sectionAllowance?.blockEnd, timeZone);
    if (sectionAllowance?.isOpen) {
      newReservations?.push(
        {
          id: sector?.id,
          sector: sector.number,
          startDate: subDays(todayInObjectTime, 1).toISOString(),
          endDate: subDays(parsedOpenStart, 1).toISOString(),
          type: ReservationsTypes.DEFAULT,
          subType: ReservationsSubTypes.START,
        },
        {
          id: sector?.id,
          sector: sector.number,
          startDate: parsedOpenEnd.toISOString(),
          endDate: addYears(todayInObjectTime, 3).toISOString(),
          type: ReservationsTypes.DEFAULT,
          subType: ReservationsSubTypes.END,
        }
      );
    }
    if (sectionAllowance?.isBlocked) {
      newReservations?.push({
        id: sector?.id,
        sector: sector.number,
        startDate: parsedBlockStart.toISOString(),
        endDate: parsedBlockEnd.toISOString(),
        type: ReservationsTypes.DEFAULT,
        subType: ReservationsSubTypes.BLOCK,
      });
    }
  }
  return newReservations;
};

const getSectorTariffPeriod = (location, sector, selectedTariffType) =>
  location?.prices
    ?.find(price => price?.id === sector?.priceId)
    ?.rates.find(rate => rate?.type === selectedTariffType) || {
    periodStart: '00:00',
    periodEnd: '00:00',
  };

const filterReservationsForFreezoneOrIce = (
  currentReservations,
  selectedTariffType,
  isFreeZoneOrIsIce
) => {
  if (isFreeZoneOrIsIce) {
    return currentReservations.filter(currentReservation => {
      const currentReservationType = currentReservation?.priceRate?.type;
      if (!currentReservationType) return currentReservation;
      return !(currentReservationType === selectedTariffType);
    });
  }
  return currentReservations;
};

const addReservationForFreezoneOrIce = (
  currentReservations,
  freezoneAndIceReservations,
  sector
) => {
  let freezoneAndIceReservationsForCurrentSector =
    freezoneAndIceReservations?.find(reservations => reservations.sectionId === sector.id)?.dates ||
    [];
  freezoneAndIceReservationsForCurrentSector = freezoneAndIceReservationsForCurrentSector.map(
    reservation => ({ ...reservation, isFreeZoneOrIsIce: true })
  );
  return [...currentReservations, ...freezoneAndIceReservationsForCurrentSector];
};

const addIntersectedReservationForFreezoneOrIce = (
  currentReservations,
  freezoneAndIceReservations
) => {
  const freezoneAndIceIntersectedReservations = freezoneAndIceReservations.map(reservation => ({
    ...reservation,
    intersected: true,
  }));
  return [...currentReservations, ...freezoneAndIceIntersectedReservations];
};

export {
  addGapForHourTariff,
  addIntersectedReservationForFreezoneOrIce,
  addReservationForFreezoneOrIce,
  addReservationForSectorOpeningAndClosingAndBlock,
  addReservationIfTodayTariffEnded,
  filterReservationsForFreezoneOrIce,
  getSectorTariffPeriod,
  isObjectAvailabilityReservation,
  parseReservationsForCorrectTimezone,
  parseReservationsForIntersectionWithService,
};
