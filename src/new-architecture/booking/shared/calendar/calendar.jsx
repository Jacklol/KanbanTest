/* eslint-disable no-param-reassign */
/* eslint-disable default-param-last */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/no-array-index-key */
import {
  addDays,
  addHours,
  addMinutes,
  areIntervalsOverlapping,
  differenceInDays,
  getDaysInMonth,
  getMonth,
  isEqual,
  isWithinInterval,
  startOfMonth,
  subDays,
} from 'date-fns';
import React, { useMemo, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useDidMountEffect } from '../../../hooks';
import { px } from '../../../utils';
import { Day } from './components';
import { noTime } from './utils';

const WEEKDAYS = [
  'Понедельник',
  'Вторник',
  'Среда',
  'Четверг',
  'Пятница',
  'Суббота',
  'Воскресенье',
];

const MONTHS = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь',
];

const MONTHS_TO_SHOW = 24;

const currentMonth = getMonth(new Date());
const today = new Date();

export const Calendar = ({
  events = [],
  inactives = [],
  ownerView,
  multiple,
  horizontal,
  startTime,
  endTime,
  onChange,
}) => {
  const [startDate, setStartDate] = useState();
  const [endDate, setEndDate] = useState();

  const [startHours, startMinutes] = startTime?.split?.(':')?.map?.(Number) || [];
  const [endHours, endMinutes] = endTime?.split?.(':')?.map?.(Number) || [];

  const isNextDay = startHours * 60 + startMinutes > endHours * 60 + endMinutes;

  useDidMountEffect(() => {
    if (onChange)
      onChange({
        startDate: addMinutes(addHours(startDate, startHours), startMinutes),
        endDate: addMinutes(addHours(endDate, endHours), endMinutes),
      });
  }, [startDate, endDate, startHours, startMinutes, endHours, endMinutes]);

  const wrapperRef = useRef(null);

  const height = useMemo(
    () => window.innerHeight - (wrapperRef?.current?.offsetTop || 0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [wrapperRef.current],
  );

  const months = Array.from({ length: MONTHS_TO_SHOW }).map((_, index) => {
    const monthNumber = (index + currentMonth) % MONTHS.length;
    const year = Number.parseInt(today.getFullYear() + (index + currentMonth) / MONTHS.length, 10);
    const startOfMonthDate = startOfMonth(new Date(year, monthNumber));
    // const endDate = endOfMonth(new Date());
    const days = Array.from({ length: getDaysInMonth(startOfMonthDate) }).map((__, i) => {
      const date = new Date(year, monthNumber, i + 1);

      return {
        number: i + 1,
        date,
        inactive:
          differenceInDays(noTime(date), noTime(today)) < 0 ||
          inactives.some(inactive =>
            areIntervalsOverlapping(
              {
                start: noTime(date),
                end: addDays(
                  new Date(
                    date.getFullYear(),
                    date.getMonth(),
                    date.getDate(),
                    startHours,
                    startMinutes,
                  ),
                  isNextDay ? 1 : 0,
                ),
              },
              {
                start: noTime(inactive.startDate),
                end: addDays(noTime(inactive.endDate), 1),
              },
            ),
          ) ||
          events.some(event => {
            if (ownerView) {
              return false;
            }

            const eventDaysDuration =
              differenceInDays(noTime(event.endDate), noTime(event.startDate)) + 1;

            const selectedIntervalOnStart = {
              start: new Date(0, 0, 0, startHours, startMinutes),
              end: addDays(new Date(0, 0, 0, endHours, endMinutes), isNextDay ? 1 : 0),
            };

            const eventInterval = {
              start: new Date(
                0,
                0,
                selectedIntervalOnStart.end.getDate(),
                event.canBookFirstDay ? event.startDate.getHours() : 0,
                event.canBookFirstDay ? event.startDate.getMinutes() : 0,
              ),
              end: new Date(
                0,
                0,
                addDays(selectedIntervalOnStart.end, eventDaysDuration - 1).getDate(),
                event.canBookLastDay ? event.endDate.getHours() : 0,
                event.canBookLastDay ? event.endDate.getMinutes() : 0,
              ),
            };

            const selectedIntervalOnEnd = {
              start: addDays(
                new Date(0, 0, eventInterval.end.getDate(), startHours, startMinutes),
                event.canBookLastDay ? 0 : 1,
              ),
              end: addDays(
                new Date(0, 0, eventInterval.end.getDate(), endHours, endMinutes),
                event.canBookLastDay ? 0 : 1,
              ),
            };

            if (date.getDate() === 22 && event.id === 2) {
              // console.log('SELECTED INTERVAL ON START', selectedIntervalOnStart);
              // console.log('SELECTED INTERVAL ON END', selectedIntervalOnEnd);
              // console.log('EVENT INTERVAL', eventInterval);
              // console.log('EVENT DURATION', eventDaysDuration);
            }

            if (
              ((isEqual(date, noTime(event.startDate)) && event.canBookFirstDay) ||
                (isEqual(date, noTime(event.endDate)) && event.canBookLastDay) ||
                (isNextDay && isEqual(addDays(date, 1), noTime(event.startDate)))) &&
              (areIntervalsOverlapping(selectedIntervalOnStart, eventInterval) ||
                areIntervalsOverlapping(eventInterval, selectedIntervalOnEnd))
            ) {
              return true;
            }

            return areIntervalsOverlapping(
              { start: noTime(date), end: noTime(addDays(date, isNextDay ? 1 : 0)) },
              {
                start: noTime(event.startDate),
                end: addDays(noTime(event.endDate), 1),
              },
            );
          }),
        events: events.filter(event =>
          isWithinInterval(date, {
            start: noTime(event.startDate),
            end: noTime(event.endDate),
          }),
        ),
      };
    });

    return {
      number: monthNumber,
      name: MONTHS[monthNumber],
      prefix: (startOfMonthDate.getDay() + 6) % 7,
      year,
      days,
    };
  });

  const handleSelectDate = date => {
    const noTimeDate = noTime(date);
    const noTimeStartDate = noTime(startDate);
    const noTimeEndDate = noTime(endDate);

    if (multiple || ownerView) {
      if (!startDate && !endDate) {
        setStartDate(noTimeDate);
        setEndDate(noTimeDate);
        return;
      }

      if (isEqual(noTimeDate, noTimeStartDate) && isEqual(noTimeDate, noTimeEndDate)) {
        setStartDate(null);
        setEndDate(null);
        return;
      }

      if (isEqual(noTimeDate, noTimeStartDate)) setStartDate(addDays(startDate, 1));
      if (isEqual(noTimeDate, noTimeEndDate)) setEndDate(subDays(endDate, 1));

      if (differenceInDays(noTimeDate, noTimeEndDate) === 1) {
        setEndDate(noTimeDate);
      }

      if (differenceInDays(noTimeDate, noTimeStartDate) === -1) {
        setStartDate(noTimeDate);
      }
    } else {
      setStartDate(noTimeDate);

      if (startHours * 60 + startMinutes > endHours * 60 + endMinutes)
        setEndDate(addDays(noTimeDate, 1));
      else setEndDate(noTimeDate);
    }
  };

  const renderDates = ({ monthNumber, year, days, prefix }) =>
    [...Array.from({ length: prefix }), ...days]
      .reduce((all, one, i) => {
        const ch = Math.floor(i / 7);
        all[ch] = [...(all[ch] || []), one];
        return all;
      }, [])
      .map((chunk, chunkIndex) => (
        <SwiperSlide key={`${chunkIndex}-${monthNumber}-${year}`}>
          <div className="flex" style={{ gap: px(3.6) }}>
            {chunk.map(({ number: dayNumber, ...day } = {}, index) =>
              dayNumber === undefined ? (
                <span
                  key={`prefix-${index}-${monthNumber}-${year}`}
                  style={{
                    width: px(38),
                    height: px(38),
                  }}
                />
              ) : (
                <Day
                  key={`${dayNumber}-${monthNumber}-${year}`}
                  noSeleclionArc={ownerView}
                  noSelectionColor={
                    !ownerView &&
                    isEqual(noTime(day.date), noTime(endDate)) &&
                    !isEqual(noTime(day.date), noTime(startDate))
                  }
                  onClick={() => handleSelectDate(day.date)}
                  selected={isWithinInterval(day.date, {
                    start: startDate,
                    end: endDate,
                  })}
                  startTime={isEqual(day.date, startDate) ? startTime : null}
                  endTime={isEqual(day.date, endDate) ? endTime : null}
                  {...day}
                />
              ),
            )}
          </div>
        </SwiperSlide>
      ));

  const renderMonth = ({ number: monthNumber, name: monthName, year, days, prefix }) => (
    <>
      <p
        style={{
          color: '#fff',
          opacity: horizontal ? 1 : 0.5,
          fontWeight: horizontal ? 300 : 400,
          marginTop: horizontal ? px(-40) : px(16),
          marginBottom: horizontal ? px(30) : px(18),
          fontSize: horizontal ? px(10) : px(20),
        }}
      >
        {monthName}&nbsp;{horizontal ? year : ''}
      </p>
      <div style={{ marginLeft: px(-5), marginRight: px(-10) }}>
        {horizontal ? (
          <Swiper className="swiper-wrapper">
            {renderDates({ monthNumber, days, prefix, year })}
          </Swiper>
        ) : (
          <div className="flex flex-col" style={{ gap: px(1.6) }}>
            {renderDates({ monthNumber, days, prefix, year })}
          </div>
        )}
      </div>
    </>
  );

  return (
    <div>
      <div
        className="flex justify-between"
        style={{
          paddingLeft: px(8),
          paddingRight: px(8),
        }}
      >
        {WEEKDAYS.map((w, index) => (
          <span
            style={{
              fontSize: 10,
              fontWeight: 300,
              color: '#fff',
              opacity: index > 4 ? 0.5 : 1,
              marginTop: horizontal ? px(30) : 0,
            }}
            key={w}
          >
            {w?.[0]}
          </span>
        ))}
      </div>
      <div
        style={{
          height: horizontal ? 'unset' : px(height),
          paddingBottom: px(24),
          overflowY: horizontal ? 'unset' : 'auto',
          overflowX: horizontal ? 'clip' : 'hidden',
        }}
        ref={wrapperRef}
      >
        {horizontal ? (
          <Swiper
            style={{
              overflowY: 'unset',
            }}
          >
            {months.map(month => (
              <SwiperSlide key={`${month.number}-${month.year}`}>{renderMonth(month)}</SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="gap-1.6 flex flex-col">{months.map(month => renderMonth(month))}</div>
        )}
      </div>
    </div>
  );
};

export default Calendar;
