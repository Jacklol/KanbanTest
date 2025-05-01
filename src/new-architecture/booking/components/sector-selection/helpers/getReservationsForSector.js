import moment from 'moment';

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
  intersected,
) => {
  const filteredData = reservations?.filter(item => {
    if (
      item.status === ReservationStatus.CONFIRMED ||
      (item.status === ReservationStatus.PENDING &&
        moment(Date.now()).diff(item?.createdAt) / 1000 / 60 <= 15)
    ) {
      console.log(
        'aaaa',
        item,
        item.status === ReservationStatus.CONFIRMED ||
          (item.status === ReservationStatus.PENDING &&
            moment(Date.now()).diff(item?.createdAt) / 1000 / 60 <= 15),
        item?.sections?.some(section => section?.number === sector?.number),
      );
      return item?.sections?.some(section => section?.number === sector?.number);
    }
    return false;
  });

  console.log('filteredData', filteredData);

  let currentReservations = parseReservationsForCorrectTimezone(filteredData, timeZone);
  currentReservations = parseReservationsForIntersectionWithService(
    currentReservations,
    currentPageType,
  );

  currentReservations = addReservationIfTodayTariffEnded(
    currentReservations,
    selectedTariffType,
    locationSelected,
    sector,
    timeZone,
  );
  currentReservations = addGapForHourTariff(currentReservations, selectedTariffType);

  currentReservations = addReservationForSectorOpeningAndClosingAndBlock(
    currentReservations,
    sector,
    timeZone,
  );

  if (isFreeZoneOrIsIce) {
    currentReservations = filterReservationsForFreezoneOrIce(
      currentReservations,
      selectedTariffType,
      isFreeZoneOrIsIce,
    );
    currentReservations = addReservationForFreezoneOrIce(
      currentReservations,
      freezoneAndIceReservations,
      sector,
    );

    if (intersected) {
      currentReservations = addIntersectedReservationForFreezoneOrIce(
        currentReservations,
        freezoneAndIceReservations,
      );
    }
  }
  return currentReservations;
};

export { getReservationsForSector };
