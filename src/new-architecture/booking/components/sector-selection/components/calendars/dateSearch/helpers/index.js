import { addYears, format, getDay, isAfter, isBefore, set } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import { intersection } from 'lodash/array';

import { getSectorDisabledDaysOfWeek } from '@/new-architecture/booking/components/sector-selection/helpers/getDisbledDaysOfWeek';
import { isObjectAvailabilityReservation } from '@/new-architecture/booking/components/sector-selection/helpers/reservations';
import {
  ReservationsSubTypes,
  ReservetionsTypes,
} from '@/new-architecture/booking/constants/types';

const getDaysWhenAllSectorsDisabledForDayOfWeek = sectors => {
  const allSectorsDisabledDaysOfWeek = [];
  for (const sector of sectors) {
    allSectorsDisabledDaysOfWeek.push(getSectorDisabledDaysOfWeek(sector));
  }
  return intersection(...allSectorsDisabledDaysOfWeek);
};

const getIsSectorAvailableInCurrentInterval = (sector, dates) => {
  const sectorDisabledDaysOfWeek = getSectorDisabledDaysOfWeek(sector);
  if (sectorDisabledDaysOfWeek) {
    for (const date of dates) {
      if (sectorDisabledDaysOfWeek.includes(getDay(date))) return false;
    }
  }
  return true;
};

const getObjectAvailabilityAndDefaultReservations = reservations => {
  const objectAvailabilityReservations = {
    [ReservationsSubTypes.START]: [],
    [ReservationsSubTypes.END]: [],
    [ReservationsSubTypes.BLOCK]: [],
  };
  const defaultReservations = [];
  for (const reservation of reservations) {
    const reservationSubType = reservation.subType;
    if (isObjectAvailabilityReservation(reservation?.subType)) {
      objectAvailabilityReservations[reservationSubType].push(reservation);
    } else {
      defaultReservations.push(reservation);
    }
  }
  return { objectAvailabilityReservations, defaultReservations };
};

const formatDate = date => format(date, 'dd-MM-yyyy');
const removeTimeFromDate = date =>
  set(date, {
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

const getReservationForAllSectorsBlockOpeningAndEnding = (
  objectAvailabilityReservations,
  timeZone,
) => {
  const endSectorsReservations = objectAvailabilityReservations[ReservationsSubTypes.END];
  const blockSectorsReservations = objectAvailabilityReservations[ReservationsSubTypes.BLOCK];
  let allSectorEndDate = endSectorsReservations[0].startDate;
  for (const endSectorReservation of endSectorsReservations) {
    let currentSectorEndDate = endSectorReservation.startDate;
    const blockReservationForCurrentSector = blockSectorsReservations.find(
      blockReservation => blockReservation.sectorNumber === endSectorReservation.sectorNumber,
    );
    if (blockReservationForCurrentSector) {
      const { startDate: blockStart, endDate: blockEnd } = blockReservationForCurrentSector;
      if (isBefore(blockStart, currentSectorEndDate) && isAfter(blockEnd, currentSectorEndDate)) {
        currentSectorEndDate = blockStart;
      }
    }
    if (isAfter(currentSectorEndDate, allSectorEndDate)) {
      allSectorEndDate = currentSectorEndDate;
    }
  }
  allSectorEndDate = set(allSectorEndDate, {
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const todayInObjectTime = toZonedTime(new Date(), timeZone);
  return [
    {
      id: endSectorsReservations[0].id,
      startDate: allSectorEndDate.toString(),
      endDate: addYears(todayInObjectTime, 3).toString(),
      type: ReservetionsTypes.DEFAULT,
      subType: ReservationsSubTypes.END,
    },
  ];
};

export {
  formatDate,
  getDaysWhenAllSectorsDisabledForDayOfWeek,
  getIsSectorAvailableInCurrentInterval,
  getObjectAvailabilityAndDefaultReservations,
  getReservationForAllSectorsBlockOpeningAndEnding,
  removeTimeFromDate,
};
