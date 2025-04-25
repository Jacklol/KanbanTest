/* eslint-disable sonarjs/no-nested-template-literals */
import { format } from 'date-fns';
import { format as formatWithTz, toZonedTime } from 'date-fns-tz';
import React, { useEffect, useState } from 'react';

import {
  blockTheAccountPageTimeData,
  getDaysInMonth,
  selectionsDate,
  timeDate,
} from '../constants/Component';
import { px } from '../constants/Px';
import { useProfile } from '../new-architecture/profile/hooks';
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
  updateAllowanse,
  block,
}) => {
  const [id, setId] = useState();
  const [show, setShow] = useState(false);

  const date = new Date();
  // const hour = date?.getHours();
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

  // const getDay = day => day?.toString().padStart(2, '0');

  const getMonth = month => monthMap[month] || '';

  const getMonthBack = monthName => {
    const entry = Object.entries(monthMap).find(([, name]) => name === monthName);
    return entry ? entry[0] : '';
  };

  const {
    data: { allowanceGroup, object },
    setData: setProfile,
  } = useProfile();

  const initialStartDate = start || new Date(currentYear, currentMonth, currentDay);

  const initialEndDate = end || new Date(currentYear, currentMonth, currentDay);

  const [time, setTime] = useState({ hour: format(initialStartDate, 'HH:mm') });
  const [startDate, setStartDate] = useState({
    year: format(initialStartDate, 'yyyy'),
    month: getMonth(format(initialStartDate, 'MM')),
    day: format(initialStartDate, 'd'),
  });

  if (!block) console.log('startDate', startDate, time);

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

  // derived props for DatePicker
  const isSingleItem = id === 1 || id === 3;
  const isDatePicker = id === 2 || id === 4;
  const dataPicker = isDatePicker
    ? {
        ...selectionsDate,
        day: selectionsDate.day.slice(
          0,
          1 + getDaysInMonth(startDate.year, selectionsDate.month.indexOf(startDate.month) + 1),
        ),
      }
    : timeDate;
  const pickerValueMap = {
    1: time,
    2: startDate,
    3: endTime,
    4: endDate,
  };
  const setPickerValueMap = {
    1: setTime,
    2: setStartDate,
    3: setEndTime,
    4: setEndDate,
  };
  const pickerValueProp = pickerValueMap[id] || '';
  const setPickerValueProp = setPickerValueMap[id] || (() => {});

  const composeDateTime = ({ year, month, day }, timeObj) => {
    const monthIdx = getMonthBack(month);
    const dayPadded = day.toString().padStart(2, '0');
    const monthPadded = monthIdx.toString().padStart(2, '0');
    const isoString = `${year}-${monthPadded}-${dayPadded}T${timeObj.hour}:00Z`;
    // if (!block) {
    //   console.log('isoString', formatWithTz(isoString, 'yyyy-MM-dd HH:mm:00', timeZone));
    // }

    // return isoString;
    return isoString;
  };

  const handleSubmit = () => {
    const startTS = composeDateTime(startDate, time);
    const endTS = composeDateTime(endDate, endTime);

    if (block) {
      updateAllowanse({ blockStart: startTS, blockEnd: endTS });
    } else {
      updateAllowanse({ openStart: startTS, openEnd: endTS });
    }

    setShow(false);
  };

  return (
    <>
      <DatePicker
        isLine
        singleItem={isSingleItem}
        title="Календарь"
        setShow={setShow}
        show={show}
        isDate={isDatePicker}
        data={dataPicker}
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
                  ? updateAllowanse({ isBlocked: checked })
                  : updateAllowanse({ isOpen: checked })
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
