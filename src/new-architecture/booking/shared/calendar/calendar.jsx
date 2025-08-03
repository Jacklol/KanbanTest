/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-param-reassign */
/* eslint-disable default-param-last */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/no-array-index-key */
import {
  addDays,
  addHours,
  addMinutes,
  addMonths,
  areIntervalsOverlapping,
  differenceInDays,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  getDaysInMonth,
  isAfter,
  isEqual,
  isSameDay,
  isWithinInterval,
  startOfMonth,
  startOfWeek,
  subDays,
  subMonths,
} from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import { PeriodType, ReservetionsTypes } from '@/new-architecture/booking/constants/types';
import { useBooking } from '@/new-architecture/booking/hooks';

import { useDidMountEffect } from '../../../hooks';
import { numberPx, px } from '../../../utils';
import { Day } from './components';
import {
  getHoursOrMinutesFromTime,
  isDateSelected,
  isDayDisabledBecauseNotAllowed,
  isDayDisabledBecauseReservation,
  noTime,
} from './utils';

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

const dateFormat = 'yyyy-MM-dd HH:mm:ss';

export const Calendar = ({
  events = [], // Список событий (мероприятий, бронирований)
  multiple: allowMultipleSelection, // Разрешает выбор диапазона дат
  horizontal, // Горизонтальная ориентация календаря
  startTime, // Время начала доступности бронирования
  endTime, // Время окончания доступности бронирования
  onChange, // Колбэк при изменении выбранных дат
  onWeekChange, // Колбэк при смене недели
  monthsUpForward = 24, // Количество будущих месяцев, доступных для выбора
  monthsBackward = 24, // Количество прошлых месяцев, доступных для выбора
  onController, // Управление внешними методами (например, принудительный скролл к дате)
  value, // Выбранные даты (начальная и конечная)
  wrapperOffsetTop = 0, // Смещение для корректного скролла
  disableScroll = false, // Отключение прокрутки
  autoScrollToToday, // Автоматический переход к сегодняшнему дню при загрузке
  isDisableSelection = false, // Запрет выбора дат
  disablePreviousDates = true, // Блокировка выбора прошедших дат
  disableReservedDates = true, // Блокировка дат, занятых в бронировании
  isDateSearch = false, // Календарь поиска по дате
  startAndEndTariffPeriodsForSectors, // Старт и конец тарифа для всех выюранных в фильтре секторов (нужно только для календаря поиска по дате)
  noSelectionArc,
  disabledDays, // Дни недели, заблокированные для выбор (потому что их нет ни в выходных ни в рабочих днях) Первый элемент в массиве - воскресенье
  timeZone, // Таймзона обьекта
  selectedTariffType, // Выбранный тариф
  presettedDate, // Дата, к которой нужно заскроллиться (для поиска по дате)
  isOnlyMonthInTitle,
  startTimeForHourTariff,
  endTimeForHourTariff,
  weekendDaysPaddingTop,
  weekendDaysPaddingBottom,
  isUserReservationsPage = false,
  isPagePauseOrSport,
  calendarWrapperRef,
  pauseSportPageType,
}) => {
  const wrapperRef = useRef(null);
  const [monthsSwiper, setMonthsSwiper] = useState(null);
  const [isPauseOrSportSelected, setIsPauseOrSportSelected] = useState(false);
  const [weeksSwipersArray, setWeeksSwipersArray] = useState([]);

  const [startDate, setStartDate] = useState();
  const [endDate, setEndDate] = useState();

  const { setData: setBooking, data: bookingData } = useBooking();

  useEffect(() => {
    if (value?.startDate) setStartDate(noTime(value?.startDate));
    else if (isUserReservationsPage) setStartDate(null);
    if (value?.endDate) setEndDate(noTime(value?.endDate));
    else if (isUserReservationsPage) setEndDate(null);
  }, [
    value?.startDate?.getDate?.(),
    value?.startDate?.getMonth?.(),
    value?.startDate?.getFullYear?.(),
    value?.endDate?.getDate?.(),
    value?.endDate?.getMonth?.(),
    value?.endDate?.getFullYear?.(),
  ]);

  const isNightTariff = isPagePauseOrSport ? false : selectedTariffType === PeriodType.NIGHT;
  const isHourTariff = isPagePauseOrSport ? false : selectedTariffType === PeriodType.HOUR;
  const isTWHourTariff = isPagePauseOrSport ? false : selectedTariffType === PeriodType.TWHOUR;

  const todayInClientTimezone = useMemo(() => new Date(), []);
  const today = useMemo(
    () => noTime(timeZone ? toZonedTime(todayInClientTimezone, timeZone) : todayInClientTimezone),
    [todayInClientTimezone],
  );

  const [startHours, startMinutes, endHours, endMinutes] = useMemo(
    () => [...getHoursOrMinutesFromTime(startTime), ...getHoursOrMinutesFromTime(endTime)],
    [startTime, endTime],
  );

  const time = {
    startHours,
    startMinutes,
    endHours,
    endMinutes,
  };

  // поменял знак с > на < чтобы в суточном тарифе был заезд одним днем а выезд другим, при нажатии на одну дату
  // поменял знак с < на <= чтобы в суточном тарифе при одинаковом указанном времени заезда и выезда был заезд одним днем а выезд другим, при нажатии на одну дату
  const isNextDay = useMemo(
    () => startHours * 60 + startMinutes >= endHours * 60 + endMinutes,
    [startHours, startMinutes, endHours, endMinutes],
  );

  const multiple = useMemo(() => allowMultipleSelection, [allowMultipleSelection]);

  const wrapperHeight = useMemo(
    () =>
      window.innerHeight -
      (wrapperRef?.current?.offsetTop || 0) +
      ((wrapperRef?.current?.offsetTop || 0) - wrapperOffsetTop - numberPx(12)),
    [wrapperRef?.current?.offsetTop],
  );

  const months = useMemo(
    () =>
      Array.from({ length: monthsUpForward + monthsBackward }).map((_, index) => {
        const startingDate = subMonths(todayInClientTimezone, monthsBackward);
        const currentMonth = startingDate.getMonth();
        const monthNumber = (index + currentMonth) % MONTHS.length;
        const year = Number.parseInt(
          startingDate.getFullYear() + (index + currentMonth) / MONTHS.length,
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
    [todayInClientTimezone, JSON.stringify(events)],
  );

  const monthsByWeeks = useMemo(() => {
    const startingDate = addDays(
      startOfWeek(startOfMonth(subMonths(todayInClientTimezone, monthsBackward))),
      1,
    );
    const endingDate = addDays(
      endOfWeek(endOfMonth(addMonths(todayInClientTimezone, monthsUpForward))),
      1,
    );

    const days = Array.from(
      { length: differenceInDays(endingDate, startingDate) + 1 },
      (_, i) => new Date(addDays(startingDate, i)),
    ).map(date => {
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
        date,
        events: dayEvents,
        nextDayEvents,
      };
    });

    const weeks = days.reduce((all, one, i) => {
      const ch = Math.floor(i / 7);
      all[ch] = [...(all[ch] || []), one];
      return all;
    }, []);

    return weeks.reduce((a, c) => {
      const monthIndex = c[3].date.getMonth();
      const monthYear = c[3].date.getFullYear();
      const month = a.find(m => m.number === monthIndex && m.year === monthYear);

      if (!month) {
        return [
          ...a,
          {
            number: monthIndex,
            name: MONTHS[monthIndex],
            year: monthYear,
            weeks: [c],
          },
        ];
      }

      month.weeks.push(c);
      return a;
    }, []);
  }, [todayInClientTimezone, JSON.stringify(events)]);

  const jumpToDate = useCallback(
    (date, smooth = true) => {
      if (horizontal) {
        if (!monthsSwiper || !weeksSwipersArray || weeksSwipersArray.length === 0) return;

        const activeMonthIndex = monthsByWeeks.findIndex(month =>
          month.weeks.some(week => week.some(day => isEqual(day.date, noTime(date)))),
        );
        if (activeMonthIndex === -1) return;

        const activeWeekIndex = monthsByWeeks[activeMonthIndex].weeks.findIndex(week =>
          week.some(day => isEqual(day.date, noTime(date))),
        );

        if (monthsSwiper && monthsSwiper.slideTo) {
          monthsSwiper.slideTo(activeMonthIndex, 0);
        }

        const activeSwiperSlides = weeksSwipersArray.filter(swiper => !swiper?.destroyed);

        if (activeSwiperSlides[activeMonthIndex]?.slideTo) {
          activeSwiperSlides[activeMonthIndex].slideTo(activeWeekIndex, 0);
        }

        onWeekChange?.(monthsByWeeks[activeMonthIndex].weeks[activeWeekIndex]);
      } else {
        const foundMonth = months.find(m => m.days.some(d => isEqual(d.date, noTime(date))));
        if (!foundMonth) return;

        document
          .querySelector(`#month-${foundMonth.number}-${foundMonth.year}`)
          ?.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant' });
      }
    },
    [horizontal, weeksSwipersArray],
  );

  const handleSelectDate = useCallback(
    (date, disabled, dayEvents) => {
      const noTimeDate = noTime(date);
      const noTimeStartDate = noTime(startDate);
      const noTimeEndDate = noTime(endDate);
      if (
        (isDisableSelection && !isDateSelected(date, startDate, endDate, multiple, isNextDay)) ||
        disabled
      ) {
        return;
      }

      if (isPagePauseOrSport) {
        const sportOrPause = dayEvents.find(
          event =>
            pauseSportPageType &&
            event?.isSportOrPausePage &&
            event?.type === ReservetionsTypes[pauseSportPageType],
        );
        const {
          startDate: sportOrPauseStartDate,
          endDate: sportOrPauseEndDate,
          id: sportOrPauseId,
          competitionId,
          type,
          lastDay,
          firstDay,
        } = sportOrPause || {};
        if (!sportOrPause && dayEvents.length > 0) return;
        if (sportOrPauseStartDate && sportOrPauseEndDate) {
          const parsedSportOrPauseStartDate = noTime(new Date(sportOrPauseStartDate));
          const parsedSportOrPauseEndDate = noTime(new Date(sportOrPauseEndDate));
          if (startDate && endDate && sportOrPauseId) {
            const isCurrentSelectedDateIncludeEvent = areIntervalsOverlapping(
              { start: noTimeStartDate, end: noTimeEndDate },
              { start: parsedSportOrPauseStartDate, end: addDays(parsedSportOrPauseEndDate, 1) },
            );
            if (isCurrentSelectedDateIncludeEvent) {
              setStartDate(null);
              setEndDate(null);
              setIsPauseOrSportSelected(false);
              setBooking({
                ...bookingData,
                competitionData: {},
              });
            }
          } else {
            setStartDate(parsedSportOrPauseStartDate);
            setEndDate(addDays(parsedSportOrPauseEndDate, 1));
            setBooking({
              ...bookingData,
              competitionData: {
                ...bookingData.competitionData,
                id: sportOrPauseId,
                competitionId,
                type,
                lastDay,
                firstDay,
                startDate: format(sportOrPauseStartDate, dateFormat),
                endDate: format(sportOrPauseEndDate, dateFormat),
              },
            });
            setIsPauseOrSportSelected(true);
          }
          return;
        }
        if (isPauseOrSportSelected) {
          return;
        }
      } else {
        const sportOrPause = dayEvents.find(event => event?.isSportOrPause);
        if (sportOrPause && disabled) return;
      }

      if (multiple || isNightTariff) {
        if (!startDate && !endDate) {
          setStartDate(noTimeDate);
          if (isNextDay) {
            setEndDate(addDays(noTimeDate, 1));
          } else {
            setEndDate(noTimeDate);
          }
          return;
        }

        if (isEqual(noTimeDate, noTimeStartDate)) {
          if (
            isEqual(noTimeDate, noTimeEndDate) ||
            (isEqual(addDays(noTimeDate, 1), noTimeEndDate) && isNextDay)
          ) {
            setStartDate(null);
            setEndDate(null);
          }

          return;
        }

        if (isEqual(noTimeDate, noTimeStartDate)) {
          setStartDate(addDays(startDate, 1));
        }
        if (isEqual(noTimeDate, noTimeEndDate)) {
          if (isNightTariff) {
            setStartDate(endDate);
            setEndDate(addDays(endDate, 1));
            return;
          }
          if (isNextDay) setEndDate(addDays(endDate, 1));
          else setEndDate(subDays(endDate, 1));
        }

        if (isEqual(noTimeDate, subDays(noTimeEndDate, 1)) && isNextDay) {
          setEndDate(subDays(endDate, 1));
        }

        if (differenceInDays(noTimeDate, noTimeEndDate) === 1) {
          if (isNightTariff) {
            setStartDate(noTimeDate);
            setEndDate(addDays(noTimeDate, 1));
            return;
          }
          return;
        }

        if (differenceInDays(noTimeDate, noTimeStartDate) === -1) {
          if (isNightTariff) {
            setStartDate(subDays(startDate, 1));
            setEndDate(startDate);
            return;
          }
          setStartDate(noTimeDate);
        }
      } else {
        if (isHourTariff) {
          calendarWrapperRef?.current?.scrollTo(0, 0);
        }
        setStartDate(noTimeDate);
        setEndDate(noTimeDate);
        // Закоментил и добавил верхнюю строчку чтобы в дневном тарифе выбиралось одно число а не как в суточном
        // if (isNextDay) setEndDate(addDays(noTimeDate, 1));
        // else setEndDate(noTimeDate);
      }
    },
    [
      multiple,
      isNextDay,
      startDate,
      endDate,
      isDisableSelection,
      monthsByWeeks,
      pauseSportPageType,
    ],
  );

  const isDayDisabled = useCallback(
    ({ events: dayEvents, nextDayEvents, date }) => {
      if (isDayDisabledBecauseNotAllowed(date, disabledDays)) {
        return true;
      }
      if (
        dayEvents.length === 1 &&
        dayEvents[0].isSportOrPause &&
        dayEvents[0].isSportOrPausePage
      ) {
        return false;
      }
      if (disableReservedDates) {
        if (differenceInDays(date, today) < 0 && disablePreviousDates) return true;
        const currentEvents = isNextDay ? [...dayEvents, ...nextDayEvents] : dayEvents;

        return isDayDisabledBecauseReservation(
          date,
          currentEvents,
          isNextDay,
          startTime,
          endTime,
          isHourTariff,
          isNightTariff,
          isTWHourTariff,
          startAndEndTariffPeriodsForSectors,
          isDateSearch,
          startTimeForHourTariff,
          endTimeForHourTariff,
        );
      }
      return false;
    },
    [
      startHours,
      endHours,
      startMinutes,
      endMinutes,
      disabledDays,
      today,
      isNightTariff,
      isHourTariff,
    ],
  );

  useDidMountEffect(() => {
    if (onChange && !isDisableSelection) {
      onChange({
        startDate: startDate
          ? addMinutes(addHours(startDate, startHours ?? 0), startMinutes ?? 0)
          : null,
        endDate: endDate ? addMinutes(addHours(endDate, endHours ?? 23), endMinutes ?? 59) : null,
      });
    }
  }, [
    startDate?.getDate?.(),
    startDate?.getMonth?.(),
    startDate?.getFullYear?.(),
    endDate?.getDate?.(),
    endDate?.getMonth?.(),
    endDate?.getFullYear?.(),
    startHours,
    startMinutes,
    endHours,
    endMinutes,
  ]);

  useDidMountEffect(() => {
    // setStartDate(null);
    // setEndDate(null);
    // IMPORTANT: changed in order to fix bug EFNG-1122
    // In case of any problems with calendar, firstly revert next line
    // to wat it was:
    // [ownerView, isNextDay, multiple]) (previous version of effect dependencies)
  }, [multiple]);

  useEffect(() => {
    if (autoScrollToToday && !startDate && !endDate) {
      jumpToDate(todayInClientTimezone, false);
    }
  }, [todayInClientTimezone, jumpToDate]);

  useEffect(() => {
    if (presettedDate) {
      jumpToDate(presettedDate, false);
    }
  }, [presettedDate, jumpToDate]);

  useEffect(
    () =>
      onController &&
      onController({
        jumpToDate,
        clear: () => {
          setStartDate(null);
          setEndDate(null);
        },
      }),
    [onController, monthsSwiper, weeksSwipersArray],
  );

  const allDaysWithCompetition = useMemo(() => {
    const competitionEvents = events.filter(event => event.isSportOrPause);
    let result = [];
    for (const { startDate: start, endDate: end } of competitionEvents) {
      if (start && end) {
        const daysInInterval = eachDayOfInterval({ start, end });
        result = [...result, ...daysInInterval];
      }
    }
    return result;
  }, [events]);

  const isDayWithSportOrPause = day => allDaysWithCompetition.find(date => isSameDay(date, day));

  const getDayInObjectCalendar = (day, dayNumber, monthNumber, year) => {
    const isCurrentDayDisabled = isDayDisabled(day);
    const onClick = () => handleSelectDate(day.date, isCurrentDayDisabled, day.events);
    const onIconClick = () => handleSelectDate(day.date, isCurrentDayDisabled, day.events);
    const isWithSportOrPause = isDayWithSportOrPause(day.date);
    return (
      <Day
        key={`${dayNumber}-${monthNumber}-${year}`}
        innerKey={`inner-${dayNumber}-${monthNumber}-${year}`}
        disabled={isCurrentDayDisabled}
        noSelectionArc={noSelectionArc}
        selected={isDateSelected(day.date, startDate, endDate, multiple, isNextDay)}
        onClick={onClick}
        onIconClick={onIconClick}
        noSelectionColor={isNextDay && isEqual(day.date, endDate)}
        time={time}
        events={day.events}
        date={day.date}
        isWithSportOrPause={isWithSportOrPause}
      />
    );
  };

  return (
    <div style={{ position: 'relative' }}>
      <div
        className="grid grid-cols-7"
        style={{
          gap: px(1.6),
          position: horizontal ? 'absolute' : 'sticky',
          left: 0,
          zIndex: 20,
          backgroundImage: `linear-gradient(to right, black, #13125E)`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100% 100%',
          padding: `${px(isOnlyMonthInTitle ? 19 : weekendDaysPaddingTop ?? 21)} 0 ${px(weekendDaysPaddingBottom ?? 16)}`,
          top: 0,
          width: '100%',
        }}
      >
        {WEEKDAYS.map((w, index) => (
          <span
            style={{
              width: px(38),
              textAlign: 'center',
              fontSize: px(10),
              fontWeight: 300,
              color: '#fff',
              opacity: index > 4 ? 0.5 : 1,
              marginTop: 0,
            }}
            key={w ?? Math.random()}
          >
            {w?.[0]}
          </span>
        ))}
      </div>
      <div
        style={{
          height: horizontal ? 'unset' : wrapperHeight,
          overflowY: disableScroll ? 'hidden' : horizontal ? 'unset' : 'auto',
          overflowX: 'visible',
        }}
        className="calendar-wrapper"
        ref={wrapperRef}
      >
        {horizontal ? (
          <Swiper
            style={{
              overflowY: 'unset',
              pointerEvents: 'none',
            }}
            onSwiper={setMonthsSwiper}
            onSlideChange={({ activeIndex, previousIndex }) => {
              const { weeks } = monthsByWeeks[activeIndex];

              if (onWeekChange && Math.abs(activeIndex - previousIndex) === 1)
                onWeekChange?.(weeks[activeIndex > previousIndex ? 0 : weeks.length - 1]);
            }}
            slidesPerView={1}
          >
            {monthsByWeeks.map(({ number: monthNumber, name: monthName, year, weeks }) => (
              <SwiperSlide key={`${monthNumber}-${year}`}>
                <p
                  style={{
                    color: '#fff',
                    opacity: 1,
                    fontWeight: 300,
                    paddingBottom: px(38),
                    fontSize: px(10),
                    lineHeight: px(10),
                    marginLeft: px(16),
                    scrollMarginTop: px(10),
                  }}
                  id={`month-${monthNumber}-${year}`}
                >
                  {isOnlyMonthInTitle ? monthName.slice(0, 3) : monthName}&nbsp;
                  {!isOnlyMonthInTitle && year}
                </p>
                <Swiper
                  onSwiper={swiper => setWeeksSwipersArray(prev => [...prev, swiper])}
                  onSlideChange={swiper =>
                    onWeekChange && onWeekChange?.(weeks[swiper.activeIndex])
                  }
                  style={{
                    pointerEvents: 'all',
                  }}
                >
                  {weeks.map(week => (
                    <SwiperSlide key={`week-${week[3].date.getDate()}-${monthNumber}-${year}`}>
                      <div className="grid grid-cols-7" style={{ gap: px(1.6) }}>
                        {week.map((day = {}) => {
                          /*                          if (!isAfter(day.date, addDays(new Date(), 3))) {
                            console.log(
                              'day',
                              day,
                              startDate,
                              endDate,
                              isDateSelected(day.date, startDate, endDate, multiple, isNextDay),
                            );
                          } */
                          const disabled = isDayDisabled(day);
                          const isWithSportOrPause = isDayWithSportOrPause(day.date);
                          return (
                            <Day
                              key={`date-${day.date.getDate()}-${monthNumber}-${year}`}
                              innerKey={`inner-date-${day.date.getDate()}-${monthNumber}-${year}`}
                              disabled={disabled}
                              selected={isDateSelected(
                                day.date,
                                startDate,
                                endDate,
                                multiple,
                                isNextDay,
                                isPagePauseOrSport,
                              )}
                              onClick={() => handleSelectDate(day.date, disabled, day.events)}
                              noSelectionColor={
                                isPagePauseOrSport ? false : isNextDay && isEqual(day.date, endDate)
                              }
                              noSelectionArc={noSelectionArc}
                              time={time}
                              events={day.events}
                              date={day.date}
                              isWithSportOrPause={isWithSportOrPause}
                            />
                          );
                        })}
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          months.map(({ number: monthNumber, name: monthName, year, days, prefix }, index) => (
            <>
              <p
                style={{
                  color: '#fff',
                  opacity: 0.5,
                  fontWeight: 400,
                  marginBottom: px(index === 0 ? 12 : 8),
                  marginTop: index === 0 ? 0 : px(4),
                  fontSize: px(20),
                  marginLeft: px(5),
                  scrollMarginTop: px(10),
                }}
                id={`month-${monthNumber}-${year}`}
              >
                {monthName}&nbsp;{year}
              </p>
              <div>
                <div className="grid grid-cols-7" style={{ gap: px(1.6) }}>
                  {[...Array.from({ length: prefix }), ...days].map(
                    ({ number: dayNumber, ...day } = {}, idx) =>
                      dayNumber === undefined ? (
                        <span
                          key={`prefix-${idx}-${monthNumber}-${year}`}
                          style={{
                            width: px(38),
                            height: px(38),
                          }}
                        />
                      ) : (
                        getDayInObjectCalendar(day, dayNumber, monthNumber, year)
                      ),
                  )}
                </div>
              </div>
            </>
          ))
        )}
      </div>
    </div>
  );
};

export default Calendar;
