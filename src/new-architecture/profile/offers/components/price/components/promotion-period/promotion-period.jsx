import { isValid } from 'date-fns';
import { format } from 'date-fns-tz';
import { useEffect, useState } from 'react';

import { PeriodType } from '@/new-architecture/booking/constants/types';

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

const getFormattedDate = (date, timeZone) => {
  const parsedDate = typeof date === 'string' ? new Date(date) : date;
  const validDate = parsedDate && isValid(parsedDate) ? parsedDate : new Date();
  return {
    year: format(validDate, 'yyyy', timeZone),
    month: getMonth(format(validDate, 'MM', timeZone)),
    day: format(validDate, 'dd', timeZone),
  };
};

const formatPeriodDate = (dateObject, time) =>
  `${dateObject.year}-${getMonthBack(dateObject.month)}-${getDay(
    dateObject.day
  )} ${time ?? '00'}:00`;

export const PromotionPeriod = ({
  start,
  end,
  priceInfo,
  discount,
  object,
  timeZone,
  dispatchFunction,
}) => {
  const [id, setId] = useState();
  const [show, setShow] = useState(false);
  const [currentStart, setCurrentStart] = useState(getFormattedDate(start, timeZone));
  const [currentEnd, setCurrentEnd] = useState(getFormattedDate(end, timeZone));

  const {
    data: { currentPromotionGroup, currentDiscountGroup, selectedLocationId, locations },
    setData: setProfile,
  } = useProfile();

  const setCurrentPromotionGroup = payload => {
    const rateType = currentPromotionGroup.type;
    const newPromotionGroup = { ...currentPromotionGroup, ...payload };

    const newLocations = locations.map(location => {
      if (location.id === selectedLocationId) {
        return {
          ...location,
          promotions: location.promotions.map(discount => ({
            ...discount,
            rates: discount.rates.map(rate => (rate.type === rateType ? newPromotionGroup : rate)),
          })),
        };
      }
      return location;
    });

    dispatchFunction(newPromotionGroup);
    setProfile({ locations: newLocations, currentPromotionGroup: newPromotionGroup });
  };

  const formatDate = ({ day, month, year } = {}) => {
    if (!day || !month || !year) return '';
    const formattedDay = day.length < 2 ? `0${day}` : day;
    const monthIndex = selectionsDate.month.indexOf(month) + 1;
    const formattedMonth = monthIndex < 10 ? `0${monthIndex}` : monthIndex;
    const formattedYear = String(year).slice(2, 4);
    return `${formattedDay}.${formattedMonth}.${formattedYear}`;
  };

  const setCurrentDiscountGroup = payload => {
    const rateType = currentDiscountGroup.type;
    const newDiscountGroup = { ...currentDiscountGroup, ...payload };

    dispatchFunction(newDiscountGroup);

    const newLocations = locations.map(location => {
      if (location.id === selectedLocationId) {
        return {
          ...location,
          discounts: location.discounts.map(discount => ({
            ...discount,
            rates: discount.rates.map(rate => (rate.type === rateType ? newDiscountGroup : rate)),
          })),
        };
      }
      return location;
    });

    setProfile({ locations: newLocations, currentDiscountGroup: newDiscountGroup });
  };

  const formattedStartDate = getFormattedDate(start, timeZone);
  const formattedEndDate = getFormattedDate(end, timeZone);

  const formattedStartTime = {
    hour: start ? format(start, 'HH:mm', timeZone) : (priceInfo.periodStart ?? '00:00'),
  };
  const formattedEndTime = {
    hour: end
      ? format(end ?? priceInfo.periodEnd, 'HH:mm', timeZone)
      : (priceInfo.periodEnd ?? '00:00'),
  };

  const isHourRate = currentDiscountGroup.type === PeriodType.HOUR;
  const isUsePeriodTime =
    (formattedEndTime.hour !== priceInfo.periodEnd ||
      formattedStartTime.hour !== priceInfo.periodStart) &&
    !isHourRate;

  const updateCurrentGroup = (formattedStart, formattedEnd) => {
    if (discount) {
      if (object) {
        setCurrentDiscountGroup({
          objectPeriodStart: formattedStart,
          objectperiodEnd: formattedEnd,
        });
      } else {
        setCurrentDiscountGroup({ periodStart: formattedStart, periodEnd: formattedEnd });
      }
    } else if (object) {
      setCurrentPromotionGroup({
        objectPeriodStart: formattedStart,
        objectperiodEnd: formattedEnd,
      });
    } else {
      setCurrentPromotionGroup({ periodStart: formattedStart, periodEnd: formattedEnd });
    }
  };

  useEffect(() => {
    if (isUsePeriodTime) {
      const formattedStart = formatPeriodDate(formattedStartDate, priceInfo.periodStart || '00:00');
      const formattedEnd = formatPeriodDate(formattedEndDate, priceInfo.periodEnd || '00:00');

      updateCurrentGroup(formattedStart, formattedEnd);
    }
  }, []);

  const openPicker = value => {
    if ((value === 1 || value === 3) && currentDiscountGroup.type !== PeriodType.HOUR) return;
    setId(value);
    setShow(true);
  };

  const handlePickerValue = value => {
    const isStartTime = id === 1;
    const isEndTime = id === 3;
    const timeStart = isHourRate
      ? isStartTime
        ? value.hour
        : formattedStartTime.hour
      : priceInfo.periodStart;
    const timeEnd = isHourRate
      ? isEndTime
        ? value.hour
        : formattedEndTime.hour
      : priceInfo.periodEnd;
    const startDate = id === 2 ? value : formattedStartDate;
    const endDate = id === 4 ? value : formattedEndDate;
    const formattedStart = formatPeriodDate(startDate, timeStart);
    const formattedEnd = formatPeriodDate(endDate, timeEnd);
    updateCurrentGroup(formattedStart, formattedEnd);
  };

  const pickerMapping = {
    1: { setter: handlePickerValue, value: formattedStartTime },
    2: { setter: handlePickerValue, value: formattedStartDate },
    3: { setter: handlePickerValue, value: formattedEndTime },
    4: { setter: handlePickerValue, value: formattedEndDate },
  };

  const now = new Date();
  const nowYear = now.getFullYear();
  const nowMonth = now.getMonth() + 1;
  const nowDay = now.getDate();

  const startYearNum = Number(currentStart.year);
  const endYearNum = Number(currentEnd.year);
  const startMonthNum = Number(getMonthBack(currentStart.month));
  const endMonthNum = Number(getMonthBack(currentEnd.month));
  const startDayNum = Number(currentStart.day);
  const endDayNum = Number(currentEnd.day);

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

  const isStartDateValid = (y, m, d) => {
    const start = new Date(`${y}-${m}-${d}`);
    const end = new Date(
      `${endYearNum}-${String(endMonthNum).padStart(2, '0')}-${String(endDayNum).padStart(2, '0')}`
    );
    return start <= end;
  };

  const isEndDateValid = (y, m, d) => {
    const start = new Date(
      `${startYearNum}-${String(startMonthNum).padStart(2, '0')}-${String(startDayNum).padStart(2, '0')}`
    );
    const end = new Date(`${y}-${m}-${d}`);
    return end >= start;
  };

  const availableDays =
    id === 2
      ? selectionsDate.day.filter(day => {
          const d = Number(day);
          const m = String(startMonthNum).padStart(2, '0');
          const y = startYearNum;
          return (
            (endYearNum === nowYear && endMonthNum === nowMonth ? d >= nowDay : true) &&
            d <= getDaysInMonth(y, startMonthNum) &&
            isStartDateValid(y, m, String(d).padStart(2, '0'))
          );
        })
      : id === 4
        ? selectionsDate.day.filter(day => {
            const d = Number(day);
            const m = String(endMonthNum).padStart(2, '0');
            const y = endYearNum;
            return (
              (endYearNum === nowYear && endMonthNum === nowMonth ? d >= nowDay : true) &&
              d <= getDaysInMonth(y, endMonthNum) &&
              isEndDateValid(y, m, String(d).padStart(2, '0'))
            );
          })
        : selectionsDate.day.filter(day => {
            const d = Number(day);
            return d >= nowDay;
          });

  return (
    <>
      <DatePicker
        isLine
        isData
        singleItem={id === 1 || id === 3}
        title="Календарь"
        setShow={setShow}
        show={show}
        isDate={id === 2 || id === 4}
        data={
          id === 2 || id === 4
            ? {
                month: availableMonths,
                day: availableDays,
                year: availableYears,
              }
            : timeDate
        }
        onSubmit={handlePickerValue}
        setPickerValue={value => {
          if (id === 2) setCurrentStart(value);
          if (id === 4) setCurrentEnd(value);
        }}
        defaultValue={pickerMapping[id]?.value || ''}
        buttonTitle="Применить"
      />

      <div style={{ gap: px(14) }} className="flex">
        {blockTheAccountPageTimeData.map(item => (
          <div key={item.id} className="flex flex-col">
            <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal opacity-50">
              {item.title}
            </p>

            <div style={{ gap: px(10) }} className="flex flex-row">
              {item.data.map(el => (
                <div key={el.id}>
                  <p
                    style={{ fontSize: px(15), lineHeight: px(20), paddingBottom: px(20) }}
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
                      ? formattedStartTime.hour
                      : el.id === 3
                        ? formattedEndTime.hour
                        : el.id === 2
                          ? formatDate(formattedStartDate)
                          : formatDate(formattedEndDate)}
                  </p>
                  <hr className="text-black opacity-30" style={{ marginTop: px(5) }} />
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
