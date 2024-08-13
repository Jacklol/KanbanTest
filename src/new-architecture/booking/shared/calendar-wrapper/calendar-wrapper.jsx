/* eslint-disable import/no-unresolved */
/* eslint-disable react-hooks/exhaustive-deps */
import { numberPx, px } from '@constants/Px';
import React, { useEffect, useMemo, useRef, useState } from 'react';

import { Calendar } from '../calendar/calendar';

export const CalendarWrapper = ({ children, showCalendar, ...props }) => {
  const wrapperRef = useRef(null);
  const [noScroll, setNoScroll] = useState(true);

  const wrapperHeight = useMemo(
    () => window.innerHeight - (wrapperRef?.current?.offsetTop || 0),
    [wrapperRef?.current?.offsetTop],
  );

  useEffect(() => {
    const scrollHandler = () => {
      setNoScroll(
        wrapperRef.current.scrollTop <
          wrapperRef.current.scrollHeight - wrapperRef.current.offsetHeight - 1,
      );
    };

    wrapperRef.current.addEventListener('scroll', scrollHandler);
  }, []);

  useEffect(() => {
    wrapperRef.current.scrollTo(0, 0);
  }, [showCalendar, children]);

  return (
    <div
      style={{
        height: wrapperHeight,
      }}
      className="no-scrollbar overflow-y-auto"
      ref={wrapperRef}
    >
      {children}
      {showCalendar && (
        <div
          style={{
            paddingLeft: px(10),
            paddingRight: px(10),
          }}
        >
          <Calendar
            noScroll={noScroll}
            offsetTop={(wrapperRef?.current?.offsetTop || 0) - numberPx(30)}
            {...props}
          />
        </div>
      )}
    </div>
  );
};

export default CalendarWrapper;
