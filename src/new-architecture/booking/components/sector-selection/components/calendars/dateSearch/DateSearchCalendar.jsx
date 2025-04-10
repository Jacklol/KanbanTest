import { addDays, areIntervalsOverlapping, eachDayOfInterval, set, subDays } from 'date-fns';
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
import { PeriodType } from '@/new-architecture/booking/constants/types';
import { Calendar } from '@/new-architecture/booking/shared/calendar';
import { getStartTimeAndEndTimeParsed } from '@/new-architecture/booking/shared/calendar/utils';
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
          let formattedReservationStart = removeTimeFromDate(reservationStart);
          if (isHourTariff) formattedReservationStart = addDays(formattedReservationStart, 1);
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
            { start: reservationStart, end: reservationEnd },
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

  const startAndEndTariffPeriodsForSectors = useMemo(
    () =>
      sectors.map(sector => {
        const { periodStart, periodEnd } = getSectorTariffPeriod(
          locationSelected,
          sector,
          selectedTariffType,
        );
        return { periodStart, periodEnd, sector: sector.number };
      }),
    [sectors, locationSelected, selectedTariffType],
  );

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
    if (oneSectorSelectedAtFilters && !isHourTariff)
      return getFormattedReservation(reservationsForAllSectors);
    const { objectAvailabilityReservations, defaultReservations } =
      getObjectAvailabilityAndDefaultReservations(reservationsForAllSectors);
    const formattedDefaultReservations = getFormattedReservation(defaultReservations);
    const formattedObjectAvailabilityReservations = getFormattedReservation(
      getReservationForAllSectorsBlockOpeningAndEnding(
        objectAvailabilityReservations,
        timeZone,
        isHourTariff,
      ),
    );
    return [...formattedDefaultReservations, ...formattedObjectAvailabilityReservations];
  }, [
    sectors,
    selectedTariffType,
    currentPageType,
    locationSelected,
    timeZone,
    reservations,
    isSelectedHourTariffSector,
  ]);

  const firstSector = startAndEndTariffPeriodsForSectors[0];

  const tariffPeriodStart = startTime || firstSector.periodStart;
  const tariffPeriodEnd = endTime || firstSector.periodEnd;

  return (
    <>
      {!showCalendarModal && (
        <Calendar
          autoScrollToToday
          horizontal
          isDateSearch
          monthsBackward={0}
          monthsUpForward={24}
          startAndEndTariffPeriodsForSectors={startAndEndTariffPeriodsForSectors}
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
