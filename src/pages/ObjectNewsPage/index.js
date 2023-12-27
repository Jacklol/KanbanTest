import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router';

import { getEvent } from '../../actions/event';
import { PeriodDatepicker } from '../../components';
import { getDaysInMonth, selectionsDate, timeDate } from '../../constants/Component';
import { getMonth } from '../../constants/Function';

export const ObjectNewsPage = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();

  const date = new Date();
  const hour = date?.getHours();
  const currentYear = date.getFullYear();
  const currentMonth = date.getMonth();
  const currentDay = date.getDate();

  const [scrollValue, setScrollValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [id, setId] = useState(1);
  const [show, setShow] = useState(false);
  const [time, setTime] = useState({
    hour: `${hour}:00` || '1',
  });

  const [startDate, setStartDate] = useState({
    day: `${currentDay}` || '1',
    month: selectionsDate?.month[currentMonth] || 'Январь',
    year: `${currentYear}` || '2023',
  });

  const [endTime, setEndTime] = useState({
    hour: `${hour}:00` || '1',
  });

  const [endDate, setEndDate] = useState({
    day: `${currentDay}` || '1',
    month: selectionsDate?.month[currentMonth] || 'Январь',
    year: `${currentYear}` || '2023  ',
  });

  function scrollHandler() {
    if (window.scrollY > scrollValue && scrollValue > 500) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
    setScrollValue(window.scrollY);
  }

  const openPicker = value => {
    setId(value);
    setShow(true);
  };

  const datePickerArray = [
    {
      singleItem: true,
      title: 'Время',
      data: timeDate,
      pickerValue: time,
      setPickerValue: setTime,
      date: undefined,
    },
    {
      singleItem: false,
      title: 'Календарь. Период',
      data: {
        ...selectionsDate,
        day: selectionsDate?.day?.slice(
          0,
          1 + getDaysInMonth(startDate?.year, getMonth(startDate?.month)),
        ),
      },
      pickerValue: startDate,
      setPickerValue: setStartDate,
      date: undefined,
    },
    {
      singleItem: true,
      title: 'Время',
      data: timeDate,
      pickerValue: endTime,
      setPickerValue: setEndTime,
    },
    {
      singleItem: false,
      title: 'Календарь. Период',
      data: {
        ...selectionsDate,
        day: selectionsDate?.day?.slice(
          0,
          1 + getDaysInMonth(endDate?.year, getMonth(endDate?.month)),
        ),
      },
      pickerValue: endDate,
      setPickerValue: setEndDate,
    },
  ];



  useEffect(() => {
    dispatch(getEvent({ id: 12 }));
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  window?.addEventListener('scroll', scrollHandler);

  return (
    <div className="global-container ">
      <main>
        {/* {data && contacts && (
          <ObjectDescriptionComponent data={data} contacts={contacts} isVisible={isVisible} />
        )} */}
        <PeriodDatepicker
          time={time}
          datePickerArray={datePickerArray}
          startDate={startDate}
          endTime={endTime}
          endDate={endDate}
          openPicker={openPicker}
          gap={14}
          show={show}
          setShow={setShow}
          id={id}
        />
      </main>
    </div>
  );
};
