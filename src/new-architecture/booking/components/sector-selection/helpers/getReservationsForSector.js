import { differenceInMinutes, parseISO } from 'date-fns';

import {
  addGapForHourTariff,
  addIntersectedReservationForFreezoneOrIce,
  addReservationForFreezoneOrIce,
  addReservationForSectorOpeningAndClosingAndBlock,
  addReservationIfTodayTariffEnded,
  filterReservationsForFreezoneOrIce,
  parseReservationsForCorrectTimezone,
  parseReservationsForIntersectionWithService,
} from '@/new-architecture/booking/components/sector-selection/helpers/reservations';
import { ReservationStatus } from '@/new-architecture/booking/constants/types';

const getReservationsForSector = (
  reservations,
  sector,
  locationSelected,
  currentPageType,
  selectedTariffType,
  timeZone,
  isFreeZoneOrIsIce,
  freezoneAndIceReservations,
  intersected
) => {
  const filteredData = reservations?.filter(item => {
    if (
      item.status === ReservationStatus.START ||
      item.status === ReservationStatus.CONFIRMED ||
      (item.status === ReservationStatus.PENDING &&
        differenceInMinutes(
          Date.now(),
          typeof item?.createdAt === 'string' ? parseISO(item.createdAt) : item.createdAt
        ) <= 15)
    ) {
      return item?.sections?.some(section => section?.number === sector?.number);
    }
    return false;
  });

  let currentReservations = parseReservationsForCorrectTimezone(filteredData, timeZone);

  currentReservations = parseReservationsForIntersectionWithService(
    currentReservations,
    currentPageType
  );

  currentReservations = addReservationIfTodayTariffEnded(
    currentReservations,
    selectedTariffType,
    locationSelected,
    sector,
    timeZone
  );
  currentReservations = addGapForHourTariff(currentReservations, selectedTariffType);

  currentReservations = addReservationForSectorOpeningAndClosingAndBlock(
    currentReservations,
    sector,
    locationSelected,
    timeZone
  );

  if (isFreeZoneOrIsIce) {
    currentReservations = filterReservationsForFreezoneOrIce(
      currentReservations,
      selectedTariffType,
      isFreeZoneOrIsIce
    );
    currentReservations = addReservationForFreezoneOrIce(
      currentReservations,
      freezoneAndIceReservations,
      sector
    );

    if (intersected) {
      currentReservations = addIntersectedReservationForFreezoneOrIce(
        currentReservations,
        freezoneAndIceReservations
      );
    }
  }
  return currentReservations;
};

const getReservationsForAllSelectedSectors = (
  reservations,
  sectors,
  locationSelected,
  currentPageType,
  selectedTariffType,
  timeZone
) => {
  const allSectorsNumbers = new Set(sectors.map(sector => sector.number));
  const filteredData = reservations?.filter(item => {
    if (
      item.status === ReservationStatus.START ||
      item.status === ReservationStatus.CONFIRMED ||
      (item.status === ReservationStatus.PENDING &&
        differenceInMinutes(
          Date.now(),
          typeof item?.createdAt === 'string' ? parseISO(item.createdAt) : item.createdAt
        ) <= 15)
    ) {
      return item?.sections?.some(section => allSectorsNumbers.has(section?.number));
    }
    return false;
  });

  let currentReservations = parseReservationsForCorrectTimezone(filteredData, timeZone);

  for (const sector of sectors) {
    currentReservations = addReservationIfTodayTariffEnded(
      currentReservations,
      selectedTariffType,
      locationSelected,
      sector,
      timeZone
    );

    currentReservations = addReservationForSectorOpeningAndClosingAndBlock(
      currentReservations,
      sector,
      locationSelected,
      timeZone
    );
  }

  return currentReservations;
};

export { getReservationsForAllSelectedSectors, getReservationsForSector };
