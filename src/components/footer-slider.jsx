import React, { useState } from 'react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import { Swiper } from 'swiper/react';

export const FooterSlider = ({ cards, slidesPerView, gap, loop, pagination, children }) => {


  return (
    <Swiper
      className={`swiper-wrapper ${cards ? 'pagination' : ''}`}
      slidesPerView={slidesPerView}
      spaceBetween={gap}
      loop={loop}
      modules={[Pagination]}
      pagination={pagination && { clickable: true }}

    >
      {children}
    </Swiper>
  );
};
