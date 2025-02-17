/* eslint-disable sonarjs/no-nested-template-literals */
/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable no-shadow */
import React, { useEffect, useState } from 'react';

import { DatePicker } from '../../../../../../../components';
import {
  blockTheAccountPageTimeData,
  getDaysInMonth,
  selectionsDate,
  timeDate,
} from '../../../../../../../constants/Component';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';

const monthNames = {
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

const monthBack = {
  Январь: '01',
  Февраль: '02',
  Март: '03',
  Апрель: '04',
  Май: '05',
  Июнь: '06',
  Июль: '07',
  Август: '08',
  Сентябрь: '09',
  Октябрь: '10',
  Ноябрь: '11',
  Декабрь: '12',
};

const getMonth = month => monthNames[month] || '';
const getMonthBack = month => monthBack[month] || '';
const getDay = day => (day.length === 1 ? `0${day}` : day);

const formatDate = ({ day, month, year }) => {
  const formattedDay = day.length < 2 ? `0${day}` : day;
  const monthIndex = selectionsDate.month.indexOf(month) + 1;
  const formattedMonth = monthIndex < 10 ? `0${monthIndex}` : monthIndex;
  const formattedYear = String(year).slice(2, 4);
  return `${formattedDay}.${formattedMonth}.${formattedYear}`;
};

export const PromotionPeriod = ({ start, end, discount, object }) => {
  const [id, setId] = useState();
  const [show, setShow] = useState(false);

  const date = new Date();
  const hour = date.getHours();
  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();
  const currentDay = date.getDate();

  const {
    data: { currentPromotionGroup, currentDiscountGroup, ...asd },
    setData: setProfile,
  } = useProfile();

  console.log({ currentPromotionGroup, currentDiscountGroup, ...asd });

  const setCurrentPromotionGroup = payload => {
    setProfile({
      currentPromotionGroup: {
        ...currentPromotionGroup,
        ...payload,
      },
    });
  };

  console.log('currentDiscountGroupFROM', currentDiscountGroup);

  const setCurrentDiscountGroup = payload => {
    console.log('payload', payload);
    console.log('setProfile', {
      ...currentDiscountGroup,
      ...payload,
    });

    setProfile({
      currentDiscountGroup: {
        ...currentDiscountGroup,
        ...payload,
      },
    });
  };

  const [time, setTime] = useState({
    hour: start?.slice(11, 16) || `${hour}:00`,
  });
  const [startDate, setStartDate] = useState({
    year: start?.slice(0, 4) || `${currentYear}`,
    month: (start && getMonth(start.slice(5, 7))) || selectionsDate.month[currentMonth] || 'Январь',
    day: start?.slice(8, 10) || `${currentDay}` || '1',
  });

  const [endTime, setEndTime] = useState({
    hour: end?.slice(11, 16) || `${hour}:00`,
  });
  const [endDate, setEndDate] = useState({
    year: end?.slice(0, 4) || `${currentYear}`,
    month: (end && getMonth(end.slice(5, 7))) || selectionsDate.month[currentMonth] || 'Январь',
    day: end?.slice(8, 10) || `${currentDay}` || '1',
  });

  const openPicker = value => {
    setId(value);
    setShow(true);
  };

  useEffect(() => {
    const formattedStart = `${startDate.year}-${getMonthBack(startDate.month)}-${getDay(
      startDate.day,
    )} ${time.hour}:00`;
    const formattedEnd = `${endDate.year}-${getMonthBack(endDate.month)}-${getDay(
      endDate.day,
    )} ${endTime.hour}:00`;

    if (discount) {
      if (object) {
        setCurrentDiscountGroup({
          objectPeriodStart: formattedStart,
          objectperiodEnd: formattedEnd,
        });
      } else {
        setCurrentDiscountGroup({
          periodStart: formattedStart,
          periodEnd: formattedEnd,
        });
      }
    } else if (object) {
      setCurrentPromotionGroup({
        objectPeriodStart: formattedStart,
        objectperiodEnd: formattedEnd,
      });
    } else {
      setCurrentPromotionGroup({
        periodStart: formattedStart,
        periodEnd: formattedEnd,
      });
    }
  }, [time, startDate, endTime, endDate]);

  const pickerMapping = {
    1: { setter: setTime, value: time },
    2: { setter: setStartDate, value: startDate },
    3: { setter: setEndTime, value: endTime },
    4: { setter: setEndDate, value: endDate },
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
        data={
          id === 2 || id === 4
            ? {
                ...selectionsDate,
                day: selectionsDate.day.slice(
                  0,
                  1 +
                    getDaysInMonth(
                      startDate.year,
                      selectionsDate.month.indexOf(startDate.month) + 1,
                    ),
                ),
              }
            : timeDate
        }
        setPickerValue={pickerMapping[id]?.setter || (() => {})}
        pickerValue={pickerMapping[id]?.value || ''}
        buttonTitle="Применить"
      />

      <div
        style={{
          gap: px(14),
        }}
        className="flex"
      >
        {blockTheAccountPageTimeData.map(item => (
          <div key={item.id} className="flex flex-col">
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
              className="font-normal opacity-50"
            >
              {item.title}
            </p>

            <div
              style={{
                gap: px(10),
              }}
              className="flex flex-row"
            >
              {item.data.map(el => (
                <div key={el.id}>
                  <p
                    style={{
                      fontSize: px(15),
                      lineHeight: px(20),
                      paddingBottom: px(20),
                    }}
                    className="font-normal opacity-50"
                  >
                    {el.subTitle}
                  </p>
                  <p
                    style={{
                      fontSize: px(20),
                      lineHeight: px(26),
                    }}
                    className="font-normal text-black"
                    onClick={() => openPicker(el.id)}
                    aria-hidden
                  >
                    {el.id === 1
                      ? time.hour
                      : el.id === 3
                        ? endTime.hour
                        : el.id === 2
                          ? formatDate(startDate)
                          : formatDate(endDate)}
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
    </>
  );
};

export default PromotionPeriod;
