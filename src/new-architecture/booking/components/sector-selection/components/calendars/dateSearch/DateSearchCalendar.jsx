import { areIntervalsOverlapping, eachDayOfInterval, set, subDays } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import React, { useMemo } from 'react';

import {
  getDaysWhenAllSectorsDisabledForDayOfWeek,
  getIsSectorAvailableInCurrentInterval,
  getObjectAvailabilityAndDefaultReservations,
  getReservationForAllSectorsBlockOpeningAndEnding,
  removeTimeFromDate,
} from '@/new-architecture/booking/components/sector-selection/components/calendars/dateSearch/helpers';
import { getReservationsForSector } from '@/new-architecture/booking/components/sector-selection/helpers/getReservationsForSector';
import { isObjectAvailabilityReservation } from '@/new-architecture/booking/components/sector-selection/helpers/reservations';
import { PeriodType, ReservationsSubTypes } from '@/new-architecture/booking/constants/types';
import { Calendar } from '@/new-architecture/booking/shared/calendar';
import { CalendarSearchHint } from '@/new-architecture/shared/calendar-search-hint';

import text from './constants/ru.json';
import { styles } from './styles/styles';

const getSectorTariffPeriod = (location, sector, selectedTariffType) =>
  location?.prices
    ?.find(price => price?.id === sector?.priceId)
    ?.rates.find(rate => rate?.type === selectedTariffType) || {};

const DateSearchCalendar = ({
  selectedTariffType,
  startTime,
  endTime,
  calendarData,
  setController,
  calendarOnchangeHandler,
  reservations,
  showCalendarModal,
  timeZone,
  sectors,
  selectedSector,
  renderSector,
  currentPageType,
  locationSelected,
  getReservationItem,
}) => {
  const isHourTariff = selectedTariffType === PeriodType.HOUR;
  const isTWHourTariff = selectedTariffType === PeriodType.TWHOUR;
  const isNightTariff = selectedTariffType === PeriodType.NIGHT;
  const oneSectorSelectedAtFilters = sectors.length === 1;
  const getSectorId = sector => (selectedSector && isHourTariff ? sector.time?.id : sector?.id);

  const isShowSectors = calendarData.endDate !== null && calendarData.startDate !== null;

  const daysWhenAllSectorsDisabledForDayOfWeek = getDaysWhenAllSectorsDisabledForDayOfWeek(sectors);

  const availableSectorsForSelectedDate = useMemo(() => {
    const { startDate: start, endDate: end } = calendarData;
    if (!start || !end) return [];
    const datesInInterval = eachDayOfInterval({ start, end });
    return sectors.filter(sector => {
      const isSectorAvailable = getIsSectorAvailableInCurrentInterval(sector, datesInInterval);
      if (!isSectorAvailable) return false;
      if (isHourTariff) return true;
      const sectorReservations = getReservationsForSector(
        reservations,
        sector,
        locationSelected,
        currentPageType,
        selectedTariffType,
        timeZone,
      );
      const { periodStart, periodEnd } = getSectorTariffPeriod(
        locationSelected,
        sector,
        selectedTariffType,
      );
      for (const reservation of sectorReservations) {
        const { startDate: reservationStart, endDate: reservationEnd, subType } = reservation;
        if (isObjectAvailabilityReservation(subType)) {
          const formattedStart = removeTimeFromDate(start);
          const formattedEnd = removeTimeFromDate(end);
          const formattedReservationStart = removeTimeFromDate(reservationStart);
          const formattedReservationEnd = removeTimeFromDate(reservationEnd);
          const dateNotAvailableBecauseAvailability = areIntervalsOverlapping(
            { start: formattedStart, end: formattedEnd },
            { start: formattedReservationStart, end: formattedReservationEnd },
            { inclusive: true },
          );
          if (dateNotAvailableBecauseAvailability) {
            return false;
          }
        } else {
          const selectedStartDateInObjectTime = toZonedTime(start, timeZone);
          const selectedEndDateInObjectTime = toZonedTime(end, timeZone);
          const dateInSectorStartTariffPeriod = set(selectedStartDateInObjectTime, {
            hours: periodStart.slice(0, 2),
            minutes: periodStart.slice(-2),
            seconds: 0,
          });
          const dateInSectorEndTariffPeriod = set(selectedEndDateInObjectTime, {
            hours: periodEnd.slice(0, 2),
            minutes: periodEnd.slice(-2),
            seconds: 0,
          });

          const parsedReservationStart =
            reservation?.subType === ReservationsSubTypes.END
              ? subDays(reservationStart, 1)
              : reservationStart;
          const isReservationForCurrentIntervalExist = areIntervalsOverlapping(
            { start: dateInSectorStartTariffPeriod, end: dateInSectorEndTariffPeriod },
            { start: parsedReservationStart, end: reservationEnd },
          );
          if (isReservationForCurrentIntervalExist) {
            return false;
          }
        }
      }
      return true;
    });
  }, [
    calendarData,
    sectors,
    selectedTariffType,
    currentPageType,
    locationSelected,
    timeZone,
    reservations,
  ]);

  const getFormattedReservation = rawReservations => getReservationItem(rawReservations);

  const { periodStart: periodStartForOneSector, periodEnd: periodEndForOneSector } = useMemo(() => {
    if (sectors.length === 1) {
      const { periodStart, periodEnd } = getSectorTariffPeriod(
        locationSelected,
        sectors[0],
        selectedTariffType,
      );
      return { periodStart, periodEnd };
    }
    return { periodStart: '00:00', periodEnd: '00:00' };
  }, [sectors, locationSelected, selectedTariffType]);

  const isSelectedHourTariffSector = isHourTariff && !!sectors[0]?.time;

  const intersectedReservationsForAllSectors = useMemo(() => {
    const reservationsForAllSectors = sectors.flatMap(sector =>
      getReservationsForSector(
        reservations,
        sector,
        locationSelected,
        currentPageType,
        selectedTariffType,
        timeZone,
      ),
    );
    if (isSelectedHourTariffSector) {
      const res = getReservationsForSector(
        reservations,
        sectors[0],
        locationSelected,
        currentPageType,
        selectedTariffType,
        timeZone,
      );
      return getFormattedReservation(res);
    }
    if (oneSectorSelectedAtFilters) return getFormattedReservation(reservationsForAllSectors);
    const { objectAvailabilityReservations, defaultReservations } =
      getObjectAvailabilityAndDefaultReservations(reservationsForAllSectors);
    return getFormattedReservation(
      getReservationForAllSectorsBlockOpeningAndEnding(objectAvailabilityReservations, timeZone),
    );
  }, [
    sectors,
    selectedTariffType,
    currentPageType,
    locationSelected,
    timeZone,
    reservations,
    isSelectedHourTariffSector,
  ]);

  const tariffPeriodStart = startTime || periodStartForOneSector;
  const tariffPeriodEnd = endTime || periodEndForOneSector;
  return (
    <>
      {!showCalendarModal && (
        <Calendar
          horizontal
          monthsBackward={0}
          monthsUpForward={24}
          startTime={tariffPeriodStart}
          endTime={tariffPeriodEnd}
          multiple={isTWHourTariff || isNightTariff}
          value={calendarData}
          onController={setController}
          onChange={value => calendarOnchangeHandler(value)}
          events={intersectedReservationsForAllSectors}
          timeZone={timeZone}
          disabledDays={daysWhenAllSectorsDisabledForDayOfWeek}
          selectedTariffType={selectedTariffType}
        />
      )}
      {isShowSectors && (
        <div className="overflow-y-auto" style={styles.sectorsContainer}>
          <div className="grid grid-cols-3" style={styles.sectorsInnerContainer}>
            {availableSectorsForSelectedDate.map(item => (
              <div key={getSectorId(item)} style={styles.sectorContainer}>
                {renderSector(item)}
              </div>
            ))}
          </div>
        </div>
      )}
      <CalendarSearchHint
        show={!calendarData?.startDate}
        title={text.hint.title}
        description={text.hint.description}
      />
    </>
  );
};

export default DateSearchCalendar;
