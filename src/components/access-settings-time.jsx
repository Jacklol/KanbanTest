/* eslint-disable sonarjs/no-nested-template-literals */
import { format } from 'date-fns';
import React, { useState } from 'react';

import {
  blockTheAccountPageTimeData,
  getDaysInMonth,
  selectionsDate,
  timeDate,
} from '../constants/Component';
import { px } from '../constants/Px';
import { DatePicker } from './date-picker';
import { Switch } from './switch';

const formatSelectionValue = (id, time, endTime, startDate, endDate, selectionsDate) => {
  switch (id) {
    case 1: {
      return time.hour;
    }
    case 3: {
      return endTime.hour;
    }
    case 2: {
      const day = +startDate.day < 10 ? `0${startDate.day}` : startDate.day;
      const monthIdx = selectionsDate.month.indexOf(startDate.month) + 1;
      const month = monthIdx < 10 ? `0${monthIdx}` : monthIdx;
      const year = String(startDate.year).slice(2);
      return `${day}.${month}.${year}`;
    }
    case 4: {
      const day = +endDate.day < 10 ? `0${endDate.day}` : endDate.day;
      const monthIdx = selectionsDate.month.indexOf(endDate.month) + 1;
      const month = monthIdx < 10 ? `0${monthIdx}` : monthIdx;
      const year = String(endDate.year).slice(2);
      return `${day}.${month}.${year}`;
    }
    default: {
      return '';
    }
  }
};

export const AccessSettingsTime = ({
  title,
  subTitle,
  description,
  checked,
  start,
  end,
  updateAllowance,
  block,
}) => {
  const [id, setId] = useState();
  const [show, setShow] = useState(false);

  const date = new Date();
  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();
  const currentDay = date.getDate();

  const monthMap = {
    '01': 'Январь',
    '02': 'Февраль',
    '03': 'Март',
    '04': 'Апрель',
    '05': 'Май',
    '06': 'Июнь',
    '07': 'Июль',
    '08': 'Август',
    '09': 'Сентябрь',
    10: 'Октябрь',
    11: 'Ноябрь',
    12: 'Декабрь',
  };

  const getMonth = month => monthMap[month] || '';

  const getMonthBack = monthName => {
    const entry = Object.entries(monthMap).find(([, name]) => name === monthName);
    return entry ? entry[0] : '';
  };

  const initialStartDate = start || new Date(currentYear, currentMonth, currentDay);

  const initialEndDate = end || new Date(currentYear, currentMonth, currentDay);

  const [time, setTime] = useState({ hour: format(initialStartDate, 'HH:mm') });
  const [startDate, setStartDate] = useState({
    year: format(initialStartDate, 'yyyy'),
    month: getMonth(format(initialStartDate, 'MM')),
    day: format(initialStartDate, 'd'),
  });

  const [endTime, setEndTime] = useState({ hour: format(initialEndDate, 'HH:mm') });
  const [endDate, setEndDate] = useState({
    year: format(initialEndDate, 'yyyy'),
    month: getMonth(format(initialEndDate, 'MM')),
    day: format(initialEndDate, 'd'),
  });

  const openPicker = value => {
    setId(value);
    setShow(true);
  };

  const isSingleItem = id === 1 || id === 3;
  const isDatePicker = id === 2 || id === 4;

  const pickerValueMap = {
    1: time,
    2: startDate,
    3: endTime,
    4: endDate,
  };
  // Clamp day utility
  const clampDay = (year, monthName, day) => {
    const month = Number(getMonthBack(monthName));
    const maxDays = getDaysInMonth(year, month);
    return Math.min(Number(day), maxDays).toString();
  };

  const setPickerValueMap = {
    1: setTime,
    2: value => {
      setStartDate(prev => ({
        ...value,
        day: clampDay(Number(value.year), value.month, value.day),
      }));
    },
    3: setEndTime,
    4: value => {
      setEndDate(prev => ({
        ...value,
        day: clampDay(Number(value.year), value.month, value.day),
      }));
    },
  };
  const pickerValueProp = pickerValueMap[id] || '';
  const setPickerValueProp = setPickerValueMap[id] || (() => {});

  const composeDateTime = ({ year, month, day }, timeObj) => {
    const monthIdx = getMonthBack(month);
    const dayPadded = day.toString().padStart(2, '0');
    const monthPadded = monthIdx.toString().padStart(2, '0');

    return `${year}-${monthPadded}-${dayPadded}T${timeObj.hour}:00Z`;
  };

  const handleSubmit = () => {
    const startTS = composeDateTime(startDate, time);
    const endTS = composeDateTime(endDate, endTime);

    if (block) {
      updateAllowance({ blockStart: startTS, blockEnd: endTS });
    } else {
      updateAllowance({ openStart: startTS, openEnd: endTS });
    }

    setShow(false);
  };

  const now = new Date();
  const nowYear = now.getFullYear();
  const nowMonth = now.getMonth() + 1;
  const nowDay = now.getDate();

  const startYearNum = Number(startDate.year);
  const endYearNum = Number(endDate.year);
  const startMonthNum = Number(getMonthBack(startDate.month));
  const endMonthNum = Number(getMonthBack(endDate.month));
  const startDayNum = Number(startDate.day);
  const endDayNum = Number(endDate.day);

  const availableYears =
    id === 2
      ? selectionsDate.year.filter(year => {
          const y = Number(year);
          return y <= endYearNum && y >= nowYear;
        })
      : id === 4
        ? selectionsDate.year.filter(year => {
            const y = Number(year);
            return y >= startYearNum && y >= nowYear;
          })
        : selectionsDate.year.filter(year => Number(year) >= nowYear);

  const availableMonths =
    id === 2
      ? startYearNum === endYearNum
        ? selectionsDate.month.filter(month => {
            const m = Number(getMonthBack(month));
            return m <= endMonthNum && (startYearNum > nowYear || m >= nowMonth);
          })
        : selectionsDate.month.filter(month => {
            const m = Number(getMonthBack(month));
            return startYearNum > nowYear || m >= nowMonth;
          })
      : id === 4
        ? startYearNum === endYearNum
          ? selectionsDate.month.filter(month => {
              const m = Number(getMonthBack(month));
              return m >= startMonthNum && (startYearNum > nowYear || m >= nowMonth);
            })
          : selectionsDate.month.filter(month => {
              const m = Number(getMonthBack(month));
              return endYearNum > nowYear || m >= nowMonth;
            })
        : selectionsDate.month.filter(month => {
            const m = Number(getMonthBack(month));
            return nowYear < endYearNum || m >= nowMonth;
          });

  const availableDays =
    id === 2
      ? startYearNum === endYearNum && startMonthNum === endMonthNum
        ? selectionsDate.day.filter(day => {
            const d = Number(day);
            return (
              d <= endDayNum && (startYearNum > nowYear || startMonthNum > nowMonth || d >= nowDay)
            );
          })
        : selectionsDate.day.filter(day => {
            const d = Number(day);
            return (
              (startYearNum > nowYear || startMonthNum > nowMonth || d >= nowDay) &&
              d <= getDaysInMonth(startYearNum, startMonthNum)
            );
          })
      : id === 4
        ? startYearNum === endYearNum && startMonthNum === endMonthNum
          ? selectionsDate.day.filter(day => {
              const d = Number(day);
              return (
                d >= startDayNum &&
                (startYearNum > nowYear || startMonthNum > nowMonth || d >= nowDay)
              );
            })
          : selectionsDate.day.filter(day => {
              const d = Number(day);
              return (
                (endYearNum > nowYear || endMonthNum > nowMonth || d >= nowDay) &&
                d <= getDaysInMonth(endYearNum, endMonthNum)
              );
            })
        : selectionsDate.day.filter(day => {
            const d = Number(day);
            return d >= nowDay;
          });

  console.log(
    id === 2 || id === 4
      ? {
          month: availableMonths,
          day: availableDays,
          year: availableYears,
        }
      : timeDate,
  );

  return (
    <>
      <DatePicker
        isLine
        singleItem={isSingleItem}
        title="Календарь"
        setShow={setShow}
        isData
        show={show}
        isDate={isDatePicker}
        data={
          id === 2 || id === 4
            ? {
                month: availableMonths,
                day: availableDays,
                year: availableYears,
              }
            : timeDate
        }
        setPickerValue={setPickerValueProp}
        pickerValue={pickerValueProp}
        buttonTitle="Применить"
        onSubmit={handleSubmit}
      />

      <div style={{ marginBottom: px(25) }}>
        <p style={{ fontSize: px(32), lineHeight: px(32), whiteSpace: 'break-spaces' }}>{title}</p>
        <p
          style={{ fontSize: px(15), lineHeight: px(20), marginBottom: px(19) }}
          className="font-normal"
        >
          {subTitle}
        </p>
        <div className="flex items-center justify-between" style={{ marginBottom: px(10) }}>
          <div>
            <p style={{ fontSize: px(20), lineHeight: px(27) }} className="font-normal">
              {description}
            </p>
            <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
              Указать период
            </p>
          </div>
          <div>
            <Switch
              toggle={checked}
              setToggle={checked =>
                block
                  ? updateAllowance({ isBlocked: checked })
                  : updateAllowance({ isOpen: checked })
              }
            />
          </div>
        </div>
        {checked && (
          <div
            style={{
              gap: px(14),
            }}
            className="flex"
          >
            {blockTheAccountPageTimeData.map(item => (
              <div key={item?.id} className="flex flex-col">
                <p
                  style={{
                    fontSize: px(15),
                    lineHeight: px(20),
                  }}
                  className="font-normal opacity-50"
                >
                  {item?.title}
                </p>

                <div
                  style={{
                    gap: px(10),
                  }}
                  className="flex flex-row"
                >
                  {item?.data?.map(el => (
                    <div key={el?.id}>
                      <p
                        style={{
                          fontSize: px(15),
                          lineHeight: px(20),
                          paddingBottom: px(15),
                        }}
                        className="font-normal  opacity-50"
                      >
                        {el?.subTitle}
                      </p>
                      <p
                        style={{
                          fontSize: px(20),
                          lineHeight: px(26),
                        }}
                        className="font-normal text-black"
                        onClick={() => openPicker(el?.id)}
                        aria-hidden
                      >
                        {formatSelectionValue(
                          el.id,
                          time,
                          endTime,
                          startDate,
                          endDate,
                          selectionsDate,
                        )}
                      </p>
                      <hr
                        className="text-black opacity-30"
                        style={{
                          marginTop: px(5),
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default AccessSettingsTime;
