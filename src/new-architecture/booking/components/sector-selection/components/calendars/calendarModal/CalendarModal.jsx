import { ClosePopupLine } from '@assets/svgs/close-popup-line';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import React, { useMemo } from 'react';

import { getDaysWhenAllSectorsDisabledForDayOfWeek } from '@/new-architecture/booking/components/sector-selection/components/calendars/dateSearch/helpers';
import { getAvailableSectorsForSelectedDate } from '@/new-architecture/booking/components/sector-selection/helpers/getAvailableSectorsForCurrentDate';
import { getReservationsForSector } from '@/new-architecture/booking/components/sector-selection/helpers/getReservationsForSector';
import { getSectorTariffPeriod } from '@/new-architecture/booking/components/sector-selection/helpers/reservations';
import { PeriodType } from '@/new-architecture/booking/constants/types';
import { BlueBackground } from '@/new-architecture/booking/shared/blue-background';
import { Calendar } from '@/new-architecture/booking/shared/calendar';
import { Header } from '@/new-architecture/booking/shared/header';
import { CircleButton, Icon, ScrollButtonsContainer } from '@/new-architecture/shared';
import { DraggableModal } from '@/new-architecture/shared/modal';

const CalendarModal = ({
  showCalendarModal,
  setShowCalendarModal,
  calendarData,
  controller,
  startTime,
  endTime,
  setController,
  calendarOnchangeHandler,
  selectedTariffType,
  sectors,
  reservations,
  locationSelected,
  currentPageType,
  timeZone,
  getReservationItem,
  setPresettedDate,
  freezoneAndIceReservations,
  noSelectionArc,
  isPagePauseOrSport,
}) => {
  const isTWHourTariff = selectedTariffType === PeriodType.TWHOUR;
  const isHourTariff = selectedTariffType === PeriodType.HOUR;
  const isFreeZoneOrIsIce = freezoneAndIceReservations?.sectorsReservations?.length > 0;

  const getFormattedReservation = rawReservations => getReservationItem(rawReservations);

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

  if (!showCalendarModal) return null;

  const closeCalendarModal = () => setShowCalendarModal(false);

  const daysWhenAllSectorsDisabledForDayOfWeek = getDaysWhenAllSectorsDisabledForDayOfWeek(sectors);

  const firstSector = startAndEndTariffPeriodsForSectors[0];
  const tariffPeriodStart = startTime || firstSector.periodStart;
  const tariffPeriodEnd = endTime || firstSector.periodEnd;

  const isDateSelected = calendarData?.startDate !== null && calendarData?.endDate !== null;
  const showConfirmButton = isDateSelected && availableSectorsForSelectedDate.length > 0;

  return (
    <DraggableModal onClose={closeCalendarModal} isShowClosePopupLine={false} isLine={false}>
      <ClosePopupLine
        style={{
          paddingTop: px(10),
          paddingBottom: px(0),
          height: px(0),
        }}
      />
      <Header
        backHandler={closeCalendarModal}
        headerTitleText="Календарь"
        topMargin={-3}
        showHeaderTitle
        showLeftBackButton
        showCrossButton={false}
        rightChildElement={
          <button
            type="button"
            onClick={() => {
              if (calendarData?.startDate) {
                controller?.jumpToDate(new Date(calendarData.startDate));
                return;
              }

              controller?.jumpToDate(new Date());
            }}
            style={{
              marginRight: px(-9),
              position: 'relative',
              zIndex: 1000,
            }}
          >
            <Icon
              style={{
                opacity: '50%',
              }}
              type={TypesIcon.CALENDAR_202_NEXT}
              width={px(45)}
              height={px(45)}
              viewBox="0 0 45 45"
            />
          </button>
        }
      />
      <BlueBackground />
      <div
        style={{
          paddingBottom: px(15),
          paddingTop: px(22),
        }}
      >
        <Calendar
          isDateSearch
          monthsBackward={0}
          monthsUpForward={24}
          startTime={tariffPeriodStart}
          endTime={tariffPeriodEnd}
          startAndEndTariffPeriodsForSectors={startAndEndTariffPeriodsForSectors}
          multiple={isTWHourTariff}
          value={calendarData}
          onController={setController}
          onChange={value => {
            calendarOnchangeHandler(value);
          }}
          noSelectionArc={noSelectionArc}
          disabledDays={daysWhenAllSectorsDisabledForDayOfWeek}
          events={intersectedReservationsForAllSectors}
          selectedTariffType={selectedTariffType}
        />
      </div>
      <ScrollButtonsContainer>
        {showConfirmButton ? (
          <>
            <CircleButton
              icon={{
                type: TypesIcon.CONFITM_SREEN_SMALL_FOR_BUTTON,
                viewBox: '0 0 19.59 24.18',
                width: px(19.59),
                height: px(24.18),
              }}
              onClick={() => {
                setShowCalendarModal(!showCalendarModal);
                if (calendarData?.startDate) {
                  setPresettedDate(calendarData.startDate);
                }
              }}
            />
            <CircleButton
              icon={{
                type: TypesIcon.ROUNDEDRETURN,
                viewBox: '1 0 27.45 25.16',
                width: px(27.45),
                height: px(25.16),
              }}
              onClick={() => {
                controller?.clear();
              }}
            />
          </>
        ) : null}
      </ScrollButtonsContainer>
    </DraggableModal>
  );
};

export default CalendarModal;
