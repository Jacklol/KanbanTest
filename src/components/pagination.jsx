import React from 'react';

import { px } from '../constants/Px';

export const Pagination = ({ size, activeIndex }) => (
  <div
    style={{
      gap: px(5),
      padding: `${px(4)} ${px(0)}`,
    }}
    className="border-ra flex items-center justify-center"
  >
    {Array.from({ length: size }, (_, index) => (
      <div
        key={index}
        style={{
          width: px(6),
          height: px(6),
          backgroundColor: activeIndex === index ? '#39CA24' : '#fff',
          transition: 'all 0.3s',
        }}
        className={`${
          activeIndex === index
            ? 'rounded-full'
            : 'rounded-full border-[1px] border-solid border-[#000000]'
        }`}
      />
    ))}
  </div>
);

export default Pagination;
