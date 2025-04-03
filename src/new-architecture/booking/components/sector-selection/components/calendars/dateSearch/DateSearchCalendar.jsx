import React from 'react';

import { PeriodType } from '@/new-architecture/booking/constants/types';
import { Calendar } from '@/new-architecture/booking/shared/calendar';
import { CalendarSearchHint } from '@/new-architecture/shared/calendar-search-hint';

import text from './constants/ru.json';
import styles from './styles/styles';

const DateSearchCalendar = ({
  selectedTariffType,
  startTime,
  endTime,
  calendarData,
  setController,
  calendarOnchangeHandler,
  reservations,
  isShowCalendar,
  showCalendarModal,
  disabledDays,
  timeZone,
  isShowSectors,
  isHorisontalSectorView,
  filteredSectors,
  multySelectSectors,
  selectedSector,
  renderSector,
}) => {
  const isHourTariff = selectedTariffType === PeriodType.HOUR;
  const isTWHourTariff = selectedTariffType === PeriodType.TWHOUR;
  const isNightTariff = selectedTariffType === PeriodType.NIGHT;

  const getSectorId = sector => (selectedSector && isHourTariff ? sector.time?.id : sector?.id);

  return (
    <>
      {isShowCalendar && !showCalendarModal && (
        <Calendar
          autoScrollToToday
          monthsBackward={0}
          monthsUpForward={24}
          startTime={startTime}
          endTime={endTime}
          multiple={isTWHourTariff || isNightTariff}
          value={calendarData}
          horizontal
          onController={setController}
          onChange={value => calendarOnchangeHandler(value)}
          events={reservations}
          selectedTariffType={selectedTariffType}
        />
      )}
      {isShowSectors && (
        <div className="overflow-y-auto" style={styles.sectorsContainer}>
          <div className="grid grid-cols-3" style={styles.sectorsInnerContainer}>
            {filteredSectors.map(item => (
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
