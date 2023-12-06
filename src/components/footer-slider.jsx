import React, { useState } from 'react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import { Swiper } from 'swiper/react';

export const FooterSlider = ({ cards, slidesPerView, gap, loop, pagination, children }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  console.log('activeIndex', activeIndex);
  return (
    <Swiper
      className={`swiper-wrapper ${cards ? 'pagination' : ''}`}
      slidesPerView={slidesPerView}
      spaceBetween={gap}
      loop={loop}
      modules={[Pagination]}
      pagination={pagination && { clickable: true }}
      onRealIndexChange={(element) => setActiveIndex(element.activeIndex)}
    >
      {children}
    </Swiper>
  );
};
