import React, { useEffect, useMemo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import { getAvailableSectorsForSelectedDate } from '@/new-architecture/booking/components/sector-selection/helpers/getAvailableSectorsForCurrentDate';
import { getSectorDisabledDaysOfWeek } from '@/new-architecture/booking/components/sector-selection/helpers/getDisbledDaysOfWeek';
import { PeriodType } from '@/new-architecture/booking/constants/types';
import { CalendarWrapper } from '@/new-architecture/booking/shared/calendar-wrapper';
import { CalendarSearchHint } from '@/new-architecture/shared/calendar-search-hint';

import text from './constants/ru.json';
import { styles } from './styles/styles';

const ObjectSearchCalendar = ({
  selectedTariffType,
  startTime,
  endTime,
  calendarData,
  setController,
  calendarOnchangeHandler,
  reservations,
  allSectorsReservations,
  showCalendarModal,
  timeZone,
  isHorisontalSectorView,
  sectors,
  multySelectSectors,
  selectedSector,
  renderSector,
  setSectorsSwiper,
  calendarWrapperRef,
  startTimeForHourTariff,
  endTimeForHourTariff,
  freezoneAndIceReservations,
  locationSelected,
  currentPageType,
  isFreeZoneOrIsIce,
  setIsBookingDisabledBecauseReservation,
  isPagePauseOrSport,
  pauseSportPageType,
}) => {
  const isHourTariff = selectedTariffType === PeriodType.HOUR;
  const isTWHourTariff = selectedTariffType === PeriodType.TWHOUR;
  const isMultiple = isTWHourTariff || isPagePauseOrSport;

  const getSectorId = sector => (selectedSector && isHourTariff ? sector?.time?.id : sector?.id);

  const isHintAvailable =
    Number.isInteger(selectedSector?.id) === false &&
    multySelectSectors?.length === 0 &&
    isHorisontalSectorView;

  const showCalendar =
    (!showCalendarModal && Number.isInteger(selectedSector?.id)) || multySelectSectors?.length > 0;

  const sectorDisabledDaysOfWeek = getSectorDisabledDaysOfWeek(selectedSector);

  const onSwiper = swiper => {
    setSectorsSwiper(swiper);
  };

  const events = useMemo(
    () => (freezoneAndIceReservations?.length ? freezoneAndIceReservations : reservations),
    [freezoneAndIceReservations, reservations],
  );

  useEffect(() => {
    if (!isPagePauseOrSport) {
      const selectedSectors = multySelectSectors?.length
        ? multySelectSectors.map(sector => sector?.number)
        : [selectedSector?.number];
      if (selectedSectors.length > 0) {
        const availableSectors = new Set(
          getAvailableSectorsForSelectedDate(
            calendarData,
            sectors,
            allSectorsReservations,
            locationSelected,
            currentPageType,
            selectedTariffType,
            timeZone,
            isFreeZoneOrIsIce,
            freezoneAndIceReservations,
            isHourTariff,
          ).map(sector => sector.number),
        );
        if (selectedSectors.every(sector => availableSectors.has(sector))) {
          setIsBookingDisabledBecauseReservation(false);
        } else {
          setIsBookingDisabledBecauseReservation(true);
        }
      }
    }
  }, [
    calendarData,
    sectors,
    selectedTariffType,
    currentPageType,
    locationSelected,
    timeZone,
    allSectorsReservations,
    isFreeZoneOrIsIce,
    freezoneAndIceReservations?.sectorsReservations,
    isPagePauseOrSport,
  ]);

  return (
    <CalendarWrapper
      noSelectionArc={isPagePauseOrSport}
      monthsBackward={0}
      monthsUpForward={24}
      startTime={startTime}
      endTime={endTime}
      multiple={isMultiple}
      value={calendarData}
      onController={setController}
      onChange={value => calendarOnchangeHandler(value)}
      setIsBookingDisabledBecauseReservation={setIsBookingDisabledBecauseReservation}
      events={events}
      showCalendar={showCalendar}
      disabledDays={sectorDisabledDaysOfWeek}
      timeZone={timeZone}
      selectedTariffType={selectedTariffType}
      calendarWrapperRef={calendarWrapperRef}
      startTimeForHourTariff={startTimeForHourTariff}
      endTimeForHourTariff={endTimeForHourTariff}
      weekendDaysPaddingTop={24}
      weekendDaysPaddingBottom={11}
      isPagePauseOrSport={isPagePauseOrSport}
      pauseSportPageType={pauseSportPageType}
    >
      <div>
        {isHorisontalSectorView ? (
          <div style={styles.horizontalView.sectorsContainer}>
            <Swiper spaceBetween={3} slidesPerView={3} onSwiper={onSwiper}>
              {sectors?.map(item => (
                <SwiperSlide style={styles.horizontalView.swiper} key={getSectorId(item)}>
                  <div style={styles.horizontalView.sectorContainer}>{renderSector(item)}</div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        ) : (
          <div
            className="grid grid-cols-3"
            style={styles.verticalView.sectorsContainer(isHourTariff)}
          >
            {sectors.map(item => (
              <div key={getSectorId(item)} style={styles.verticalView.sectorContainer}>
                {renderSector(item)}
              </div>
            ))}
          </div>
        )}
        <CalendarSearchHint
          show={isHintAvailable}
          title={text.hint.title}
          description={text.hint.description}
          paddingTop={27}
        />
      </div>
    </CalendarWrapper>
  );
};

export default ObjectSearchCalendar;
