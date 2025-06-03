/* eslint-disable no-restricted-syntax */
import React, { useEffect, useMemo } from 'react';

import { getDaysWhenAllSectorsDisabledForDayOfWeek } from '@/new-architecture/booking/components/sector-selection/components/calendars/dateSearch/helpers';
import { getAvailableSectorsForSelectedDate } from '@/new-architecture/booking/components/sector-selection/helpers/getAvailableSectorsForCurrentDate';
import { getReservationsForSector } from '@/new-architecture/booking/components/sector-selection/helpers/getReservationsForSector';
import { getSectorTariffPeriod } from '@/new-architecture/booking/components/sector-selection/helpers/reservations';
import { PeriodType } from '@/new-architecture/booking/constants/types';
import { Calendar } from '@/new-architecture/booking/shared/calendar';
import { CalendarSearchHint } from '@/new-architecture/shared/calendar-search-hint';
import { px } from '@/new-architecture/utils';

import text from './constants/ru.json';
import { styles } from './styles/styles';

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
  setSelectedSector,
  renderSector,
  currentPageType,
  locationSelected,
  getReservationItem,
  presettedDate,
  freezoneAndIceReservations,
  setIsBookingDisabledBecauseReservation,
  isPagePauseOrSport,
  pauseSportPageType,
}) => {
  const isHourTariff = selectedTariffType === PeriodType.HOUR;
  const isTWHourTariff = selectedTariffType === PeriodType.TWHOUR;
  const isMultiple = isTWHourTariff || isPagePauseOrSport;
  const isFreeZoneOrIsIce = freezoneAndIceReservations?.sectorsReservations?.length > 0;
  const getSectorId = sector => (selectedSector && isHourTariff ? sector.time?.id : sector?.id);

  const isShowSectors = calendarData.endDate !== null && calendarData.startDate !== null;

  const daysWhenAllSectorsDisabledForDayOfWeek = getDaysWhenAllSectorsDisabledForDayOfWeek(sectors);

  const availableSectorsForSelectedDate = useMemo(
    () =>
      getAvailableSectorsForSelectedDate(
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
        isPagePauseOrSport,
      ),
    [
      calendarData,
      sectors,
      selectedTariffType,
      currentPageType,
      locationSelected,
      timeZone,
      reservations,
      isFreeZoneOrIsIce,
      freezoneAndIceReservations?.sectorsReservations,
      isPagePauseOrSport,
    ],
  );

  useEffect(() => {
    if (selectedSector) {
      const isSelectedSectorBookable = availableSectorsForSelectedDate.find(
        sector => sector.number === selectedSector.number,
      );
      if (isSelectedSectorBookable) {
        setIsBookingDisabledBecauseReservation(false);
      } else {
        setSelectedSector(null);
        setIsBookingDisabledBecauseReservation(true);
      }
    }
  }, [availableSectorsForSelectedDate, selectedSector]);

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

  const intersectedReservationsForAllSectors = useMemo(() => {
    const reservationsForAllSectors = sectors.flatMap(sector =>
      getReservationsForSector(
        reservations,
        sector,
        locationSelected,
        currentPageType,
        selectedTariffType,
        timeZone,
        isFreeZoneOrIsIce,
        freezoneAndIceReservations.intersectedSectorsReservation,
        true,
      ),
    );
    return getFormattedReservation(reservationsForAllSectors);
  }, [
    sectors,
    selectedTariffType,
    currentPageType,
    locationSelected,
    timeZone,
    reservations,
    isFreeZoneOrIsIce,
  ]);

  const firstSector = startAndEndTariffPeriodsForSectors[0];

  const tariffPeriodStart = startTime || (!isHourTariff && firstSector?.periodStart);
  const tariffPeriodEnd = endTime || (!isHourTariff && firstSector?.periodEnd);

  return (
    <div style={{ paddingTop: px(2) }}>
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
          multiple={isMultiple}
          value={calendarData}
          onController={setController}
          onChange={value => calendarOnchangeHandler(value)}
          events={intersectedReservationsForAllSectors}
          timeZone={timeZone}
          disabledDays={daysWhenAllSectorsDisabledForDayOfWeek}
          selectedTariffType={selectedTariffType}
          presettedDate={presettedDate}
          isPagePauseOrSport={isPagePauseOrSport}
          noSelectionArc={isPagePauseOrSport}
          pauseSportPageType={pauseSportPageType}
        />
      )}
      {isShowSectors && (
        <div className="overflow-y-auto" style={styles.sectorsContainer}>
          {availableSectorsForSelectedDate?.length ? (
            <div
              className="grid grid-cols-3"
              style={{ ...styles.sectorsInnerContainer, paddingBottom: px(80) }}
            >
              {availableSectorsForSelectedDate.map(item => (
                <div key={getSectorId(item)} style={styles.sectorContainer}>
                  {renderSector(item)}
                </div>
              ))}
            </div>
          ) : (
            <p className="font-normal" style={styles.noSectorsContainer}>
              {text.noSectors}
            </p>
          )}
        </div>
      )}
      <CalendarSearchHint
        show={!calendarData?.startDate}
        title={text.hint.title}
        description={text.hint.description}
        paddingTop={27}
      />
    </div>
  );
};

export default DateSearchCalendar;
