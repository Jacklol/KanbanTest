import { getDay, set } from 'date-fns';
import intersection from 'lodash.intersection';

import { getSectorDisabledDaysOfWeek } from '@/new-architecture/booking/components/sector-selection/helpers/getDisabledDaysOfWeek';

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

const removeTimeFromDate = date =>
  set(date, {
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

export {
  getDaysWhenAllSectorsDisabledForDayOfWeek,
  getIsSectorAvailableInCurrentInterval,
  removeTimeFromDate,
};
