import React from 'react';
import { px } from '../constants/Px';

export const Pagination = ({ size, activIndex }) => {

  return (
    <div
      style={{
        gap: px(5),
        padding: `${px(4)} ${px(0)}`,
      }}
      className='flex  items-center justify-center border-ra'
    >
      {Array?.from({ length: size }, (_, i) => (
        <div
          key={i}
          style={{
            width: px(6),
            height: px(6),
            backgroundColor: activIndex === i ? '#39CA24' : '#fff',
            transition: 'all 0.3s',
        
          }}
          className={` ${
            activIndex !== i ? 'rounded-full border-solid border-[1px] border-[#000000]': 'rounded-full'
          } `}
        />
      ))}
    </div>
  );
};

export default Pagination;
