/* eslint-disable import/no-unresolved */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useMemo, useState } from 'react';

import { px } from '@/new-architecture/utils';

import { Calendar } from '../calendar/calendar';

export const CalendarWrapper = ({ children, showCalendar, calendarWrapperRef, ...props }) => {
  const [noScroll, setNoScroll] = useState(true);

  const wrapperHeight = useMemo(
    () => window.innerHeight - (calendarWrapperRef?.current?.offsetTop || 0),
    [calendarWrapperRef?.current?.offsetTop],
  );

  useEffect(() => {
    const scrollHandler = () => {
      setNoScroll(
        calendarWrapperRef.current.scrollTop <
          calendarWrapperRef.current.scrollHeight - calendarWrapperRef.current.offsetHeight - 1,
      );
    };

    calendarWrapperRef.current.addEventListener('scroll', scrollHandler);
  }, []);

  useEffect(() => {
    calendarWrapperRef.current.scrollTo(0, 0);
  }, [showCalendar]);

  return (
    <div
      ref={calendarWrapperRef}
      className="no-scrollbar overflow-y-auto overscroll-none"
      style={{
        height: wrapperHeight,
        paddingBottom: showCalendar ? 0 : px(80),
        ...props.style,
      }}
    >
      <div aria-hidden>{children}</div>
      {showCalendar && (
        <div>
          <Calendar
            disableScroll={noScroll}
            offsetTop={calendarWrapperRef?.current?.offsetTop || 0}
            calendarWrapperRef={calendarWrapperRef}
            {...props}
          />
        </div>
      )}
    </div>
  );
};

export default CalendarWrapper;
