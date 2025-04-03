import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import { PeriodType } from '@/new-architecture/booking/constants/types';
import { CalendarWrapper } from '@/new-architecture/booking/shared/calendar-wrapper';
import { CalendarSearchHint } from '@/new-architecture/shared/calendar-search-hint';

import text from './constants/ru.json';
import styles from './styles/styles';

const ObjectSearchCalendar = ({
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

  const getSectorId = sector => (selectedSector && isHourTariff ? sector?.time?.id : sector?.id);

  const isHintAvailable =
    Number.isInteger(selectedSector?.id) === false &&
    multySelectSectors?.length === 0 &&
    isHorisontalSectorView;

  return (
    <CalendarWrapper
      monthsBackward={0}
      monthsUpForward={24}
      startTime={startTime}
      endTime={endTime}
      multiple={isTWHourTariff || isNightTariff}
      value={calendarData}
      onController={setController}
      onChange={value => calendarOnchangeHandler(value)}
      events={reservations}
      showCalendar={isShowCalendar && !showCalendarModal}
      disabledDays={disabledDays}
      timeZone={timeZone}
      selectedTariffType={selectedTariffType}
    >
      {isShowSectors && (
        <div>
          {isHorisontalSectorView ? (
            <div style={styles.horizontalView.sectorsContainer}>
              <Swiper spaceBetween={3} slidesPerView={3}>
                {filteredSectors?.map(item => (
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
              {filteredSectors.map(item => (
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
          />
        </div>
      )}
    </CalendarWrapper>
  );
};

export default ObjectSearchCalendar;
