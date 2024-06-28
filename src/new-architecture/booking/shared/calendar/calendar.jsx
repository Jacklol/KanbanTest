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
  isEqual,
  isWithinInterval,
  startOfMonth,
  subDays,
} from 'date-fns';
import React, { useCallback, useMemo, useRef, useState } from 'react';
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

export const Calendar = ({
  events = [],
  ownerView,
  multiple: defaultMultiple,
  horizontal,
  startTime,
  endTime,
  onChange,
}) => {
  const wrapperRef = useRef(null);

  const [startDate, setStartDate] = useState();
  const [endDate, setEndDate] = useState();

  const today = useMemo(() => noTime(new Date()), []);

  const [startHours, startMinutes, endHours, endMinutes] = useMemo(
    () => [
      ...(startTime?.split?.(':')?.map?.(Number) || []),
      ...(endTime?.split?.(':')?.map?.(Number) || []),
    ],
    [startTime, endTime],
  );

  const time = {
    startHours,
    startMinutes,
    endHours,
    endMinutes,
  };

  const isNextDay = useMemo(
    () => startHours * 60 + startMinutes > endHours * 60 + endMinutes,
    [startHours, startMinutes, endHours, endMinutes],
  );

  const multiple = useMemo(
    () => (defaultMultiple || ownerView) && !isNextDay,
    [defaultMultiple, ownerView, isNextDay],
  );

  const wrapperHeight = useMemo(
    () => window.innerHeight - (wrapperRef?.current?.offsetTop || 0),
    [],
  );

  const calendar = useMemo(
    () =>
      Array.from({ length: MONTHS_TO_SHOW }).map((_, index) => {
        const currentMonth = today.getMonth();
        const monthNumber = (index + currentMonth) % MONTHS.length;
        const year = Number.parseInt(
          today.getFullYear() + (index + currentMonth) / MONTHS.length,
          10,
        );
        const startOfMonthDate = startOfMonth(new Date(year, monthNumber));

        const days = Array.from({ length: getDaysInMonth(startOfMonthDate) }).map((__, i) => {
          const date = new Date(year, monthNumber, i + 1);

          const dayEvents = events.filter(event =>
            isWithinInterval(date, {
              start: noTime(event.startDate),
              end: noTime(event.endDate),
            }),
          );

          const nextDayEvents = events.filter(event =>
            isWithinInterval(addDays(date, 1), {
              start: noTime(event.startDate),
              end: noTime(event.endDate),
            }),
          );

          return {
            number: i + 1,
            date,
            events: dayEvents,
            nextDayEvents,
          };
        });

        return {
          number: monthNumber,
          name: MONTHS[monthNumber],
          prefix: (startOfMonthDate.getDay() + 6) % 7,
          year,
          days,
        };
      }),
    [today, JSON.stringify(events)],
  );

  const handleSelectDate = date => {
    const noTimeDate = noTime(date);
    const noTimeStartDate = noTime(startDate);
    const noTimeEndDate = noTime(endDate);

    if (multiple) {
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

      if (isNextDay) setEndDate(addDays(noTimeDate, 1));
      else setEndDate(noTimeDate);
    }
  };

  const isDayDisabled = useCallback(
    ({ events: dayEvents, nextDayEvents, date }) =>
      differenceInDays(date, today) < 0 ||
      (isNextDay ? [...dayEvents, ...nextDayEvents] : dayEvents).some(event => {
        if (ownerView && event.canOwnerBook) {
          return false;
        }

        const selectedInterval = {
          start: new Date(
            date.getFullYear(),
            date.getMonth(),
            date.getDate(),
            startHours,
            startMinutes,
          ),
          end: addDays(
            new Date(date.getFullYear(), date.getMonth(), date.getDate(), endHours, endMinutes),
            isNextDay ? 1 : 0,
          ),
        };

        const eventInterval = {
          start: event.canBookFirstDay ? event.startDate : noTime(event.startDate),
          end: event.canBookLastDay ? event.endDate : noTime(addDays(event.endDate, 1)),
        };

        return areIntervalsOverlapping(selectedInterval, eventInterval);
      }),
    [startHours, endHours, startMinutes, endMinutes, ownerView],
  );

  const renderDays = ({ monthNumber, year, days, prefix }) =>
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
                  disabled={isDayDisabled(day)}
                  selected={
                    isWithinInterval(day.date, {
                      start: startDate,
                      end: endDate,
                    })
                      ? multiple || isNextDay
                        ? isEqual(startDate, endDate)
                          ? true
                          : isEqual(day.date, startDate)
                            ? 'start'
                            : isEqual(day.date, endDate)
                              ? 'end'
                              : 'middle'
                        : true
                      : false
                  }
                  onClick={() => handleSelectDate(day.date)}
                  noSeleclionArc={ownerView}
                  noSelectionColor={isNextDay && isEqual(day.date, endDate)}
                  time={time}
                  events={day.events}
                  date={day.date}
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
          marginLeft: px(5),
        }}
      >
        {monthName}&nbsp;{year}
      </p>
      <div>
        {horizontal ? (
          <Swiper className="swiper-wrapper">
            {renderDays({ monthNumber, days, prefix, year })}
          </Swiper>
        ) : (
          <div className="flex flex-col" style={{ gap: px(1.6) }}>
            {renderDays({ monthNumber, days, prefix, year })}
          </div>
        )}
      </div>
    </>
  );

  useDidMountEffect(() => {
    if (onChange)
      onChange({
        startDate: startDate ? addMinutes(addHours(startDate, startHours), startMinutes) : null,
        endDate: endDate ? addMinutes(addHours(endDate, endHours), endMinutes) : null,
      });
  }, [startDate, endDate, startHours, startMinutes, endHours, endMinutes]);

  useDidMountEffect(() => {
    setStartDate(null);
    setEndDate(null);
  }, [ownerView, isNextDay, multiple, JSON.stringify(events)]);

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
              fontSize: px(10),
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
          height: horizontal ? 'unset' : px(wrapperHeight),
          paddingBottom: px(24),
          overflowY: horizontal ? 'unset' : 'auto',
          overflowX: 'visible',
          marginLeft: px(-5),
          marginRight: px(-10),
        }}
        ref={wrapperRef}
      >
        {horizontal ? (
          <Swiper
            style={{
              overflowY: 'unset',
            }}
          >
            {calendar.map(month => (
              <SwiperSlide key={`${month.number}-${month.year}`}>{renderMonth(month)}</SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="gap-1.6 flex flex-col">
            {calendar.map(month => (
              <div key={`${month.number}-${month.year}`}>{renderMonth(month)}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Calendar;
