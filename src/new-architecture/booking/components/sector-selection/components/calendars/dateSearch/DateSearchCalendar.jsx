import { areIntervalsOverlapping, eachDayOfInterval, set } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import React, { useMemo } from 'react';

import {
  getDaysWhenAllSectorsDisabledForDayOfWeek,
  getIsSectorAvailableInCurrentInterval,
  getObjectAvailabilityAndDefaultReservations,
  getReservationForAllSectorsBlockOpeningAndEnding,
} from '@/new-architecture/booking/components/sector-selection/components/calendars/dateSearch/helpers';
import { getReservationsForSector } from '@/new-architecture/booking/components/sector-selection/helpers/getReservationsForSector';
import { PeriodType } from '@/new-architecture/booking/constants/types';
import { Calendar } from '@/new-architecture/booking/shared/calendar';
import { CalendarSearchHint } from '@/new-architecture/shared/calendar-search-hint';

import text from './constants/ru.json';
import styles from './styles/styles';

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
      for (const reservation of sectorReservations) {
        const { startDate: reservationStart, endDate: reservationEnd } = reservation;
        const selectedDateInObjectTime = toZonedTime(start, timeZone);
        const { periodStart, periodEnd } = getSectorTariffPeriod(
          locationSelected,
          sector,
          selectedTariffType,
        );
        const dateInSectorStartTariffPeriod = set(selectedDateInObjectTime, {
          hours: periodStart.slice(0, 2),
          minutes: periodStart.slice(-2),
          seconds: 0,
        });
        const dateInSectorEndTariffPeriod = set(selectedDateInObjectTime, {
          hours: periodEnd.slice(0, 2),
          minutes: periodEnd.slice(-2),
          seconds: 0,
        });
        if (
          areIntervalsOverlapping(
            { start: dateInSectorStartTariffPeriod, end: dateInSectorEndTariffPeriod },
            { start: reservationStart, end: reservationEnd },
          )
        ) {
          return false;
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

  const { periodStart = '00:00', periodEnd = '00:00' } = useMemo(
    () => getSectorTariffPeriod(locationSelected, selectedSector, selectedTariffType),
    [selectedSector, locationSelected, selectedTariffType],
  );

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
    if (oneSectorSelectedAtFilters) return getFormattedReservation(reservationsForAllSectors);
    const { objectAvailabilityReservations, defaultReservations } =
      getObjectAvailabilityAndDefaultReservations(reservationsForAllSectors);
    return getFormattedReservation(
      getReservationForAllSectorsBlockOpeningAndEnding(objectAvailabilityReservations, timeZone),
    );
  }, [sectors, selectedTariffType, currentPageType, locationSelected, timeZone, reservations]);

  const tariffPeriodStart = startTime || periodStart;
  const tariffPeriodEnd = endTime || periodEnd;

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
