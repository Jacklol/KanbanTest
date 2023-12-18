import React, { useEffect, useRef, useState } from 'react';
import { px } from '../constants/Px';
import { getFormatDate } from '../constants/Function';
import { userCardMonthDate } from '../constants/Component';

export const DateContainer = ({ itemDate }) => {
  const ref = useRef();
  const [scrolling, setScrolling] = useState(false);
  const currentDate = new Date();
  const formatDate = getFormatDate(currentDate, true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolling(ref.current.offsetTop > 0);
      console.log(ref.current.offsetTop);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      className='flex justify-center z-50'
      style={{
        position: 'sticky',
        top: px(69),
        color: scrolling ? 'rgba(255, 0, 0, 0.5)' : 'rgba(0, 0, 0, 0.3)',
      }}
    >
      <p
        className={`${
          scrolling ? 'shadow-[0px_3px_6px_0_rgba(0,0,0,0.3)]' : ''
        } mb-[10px] px-[15px] py-[5px] text-[15px] leading-[20px] font-bold z-50 bg-white rounded-[50px]`}
      >{`${
        formatDate === itemDate
          ? 'Сегодня, ' +
            itemDate.split('.')[0] +
            ' ' +
            userCardMonthDate[itemDate.split('.')[1] - 1].toLowerCase()
          : itemDate.split('.')[0] +
            ' ' +
            userCardMonthDate[itemDate.split('.')[1] - 1].toLowerCase() +
            ' ' +
            itemDate.split('.')[2]
      }`}</p>
    </div>
  );
};

export default DateContainer;
