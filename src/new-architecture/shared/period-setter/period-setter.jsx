/* eslint-disable import/no-cycle */
/* eslint-disable sonarjs/no-nested-template-literals */
/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable no-shadow */
import React, { useEffect, useState } from 'react';

import { DatePicker } from '../../../components';
import {
  blockTheAccountPageTimeData,
  getDaysInMonth,
  selectionsDate,
  timeDate,
} from '../../../constants/Component';
import { px } from '../../utils';

export const PeriodSetter = ({ start, end, onChangeStart, onChangeEnd }) => {
  const [id, setId] = useState();
  const [show, setShow] = useState(false);
  const date = new Date();
  const hour = date.getHours();
  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();
  const currentDay = date.getDate();

  console.log('start', start, end);

  const getMonth = month =>
    month === '01'
      ? 'Январь'
      : month === '02'
        ? 'Февраль'
        : month === '03'
          ? 'Март'
          : month === '04'
            ? 'Апрель'
            : month === '05'
              ? 'Май'
              : month === '06'
                ? 'Июнь'
                : month === '07'
                  ? 'Июль'
                  : month === '08'
                    ? 'Август'
                    : month === '09'
                      ? 'Сентябрь'
                      : month === '10'
                        ? 'Октябрь'
                        : month === '11'
                          ? 'Ноябрь'
                          : 'Декабрь';

  const getDay = day => (day.length === 1 ? `0${day}` : day);

  const getMonthBack = month =>
    month === 'Январь'
      ? '01'
      : month === 'Февраль'
        ? '02'
        : month === 'Март'
          ? '03'
          : month === 'Апрель'
            ? '04'
            : month === 'Май'
              ? '05'
              : month === 'Июнь'
                ? '06'
                : month === 'Июль'
                  ? '07'
                  : month === 'Август'
                    ? '08'
                    : month === 'Сентябрь'
                      ? '09'
                      : month === 'Октябрь'
                        ? '10'
                        : month === 'Ноябрь'
                          ? '11'
                          : '12';

  const formatISO = (dateObj, timeObj) => {
    const formattedHour = timeObj.hour.length < 5 ? `0${timeObj.hour}` : timeObj.hour;
    return `${dateObj.year}-${getMonthBack(dateObj.month)}-${getDay(dateObj.day)}T${formattedHour}:00.000Z`;
  };

  const formatDisplayDate = dateObj => {
    const day = dateObj.day.length < 2 ? `0${dateObj.day}` : dateObj.day;
    const monthIndex = selectionsDate.month.indexOf(dateObj.month) + 1;
    const month = monthIndex < 10 ? `0${monthIndex}` : monthIndex;
    const year = String(dateObj.year).slice(2, 4);
    return `${day}.${month}.${year}`;
  };

  const [time, setTime] = useState({ hour: start?.slice(11, 16) || `${hour}:00` });
  const [startDate, setStartDate] = useState({
    year: start?.slice(0, 4) || `${currentYear}`,
    month: (start && getMonth(start.slice(5, 7))) || selectionsDate.month[currentMonth] || 'Январь',
    day: start?.slice(8, 10) || `${currentDay}`,
  });

  const [endTime, setEndTime] = useState({ hour: end?.slice(11, 16) || `${hour}:00` });
  const [endDate, setEndDate] = useState({
    year: end?.slice(0, 4) || `${currentYear}`,
    month: (end && getMonth(end.slice(5, 7))) || selectionsDate.month[currentMonth] || 'Январь',
    day: end?.slice(8, 10) || `${currentDay}`,
  });

  const openPicker = value => {
    setId(value);
    setShow(true);
  };

  useEffect(() => {
    onChangeStart(formatISO(startDate, time));
  }, [time, startDate]);

  useEffect(() => {
    if (onChangeEnd) {
      onChangeEnd(formatISO(endDate, endTime));
    }
  }, [endTime, endDate]);

  const pickerData =
    id === 2 || id === 4
      ? {
          ...selectionsDate,
          day: selectionsDate.day.slice(
            0,
            1 + getDaysInMonth(startDate.year, selectionsDate.month.indexOf(startDate.month) + 1),
          ),
        }
      : timeDate;

  const pickerSetters = {
    1: setTime,
    2: setStartDate,
    3: setEndTime,
    4: setEndDate,
  };

  const pickerValues = {
    1: time,
    2: startDate,
    3: endTime,
    4: endDate,
  };

  return (
    <>
      <DatePicker
        isLine
        singleItem={id === 1 || id === 3}
        title="Календарь"
        setShow={setShow}
        show={show}
        isDate={id === 2 || id === 4}
        data={pickerData}
        setPickerValue={pickerSetters[id] || (() => {})}
        pickerValue={pickerValues[id] || ''}
        buttonTitle="Применить"
      />
      <div style={{ marginBottom: px(19) }}>
        <div style={{ gap: px(14) }} className="flex">
          {(end ? blockTheAccountPageTimeData : blockTheAccountPageTimeData.slice(0, 1)).map(
            item => (
              <div key={item.id} className="flex flex-col">
                <p
                  style={{ fontSize: px(15), lineHeight: px(20) }}
                  className="font-normal opacity-50"
                >
                  {item.title}
                </p>
                <div style={{ gap: px(10) }} className="flex flex-row">
                  {item.data.map(el => (
                    <div key={el.id}>
                      <p
                        style={{ fontSize: px(15), lineHeight: px(20), paddingBottom: px(13) }}
                        className="font-normal opacity-50"
                      >
                        {el.subTitle}
                      </p>
                      <p
                        style={{ fontSize: px(20), lineHeight: px(26) }}
                        className="font-normal text-black"
                        onClick={() => openPicker(el.id)}
                        aria-hidden
                      >
                        {el.id === 1
                          ? time.hour
                          : el.id === 3
                            ? endTime.hour
                            : el.id === 2
                              ? formatDisplayDate(startDate)
                              : formatDisplayDate(endDate)}
                      </p>
                      <hr className="text-black opacity-30" style={{ marginTop: px(5) }} />
                    </div>
                  ))}
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </>
  );
};

export default PeriodSetter;
