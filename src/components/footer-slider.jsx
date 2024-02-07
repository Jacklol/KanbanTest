/* eslint-disable import/no-unresolved */
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import React from 'react';
import { Pagination } from 'swiper/modules';
import { Swiper } from 'swiper/react';

export const FooterSlider = ({
  cards,
  slidesPerView,
  gap,
  loop,
  pagination,
  children,
  onRealIndexChange,
}) => (
  <Swiper
    className={`swiper-wrapper ${cards ? 'pagination' : ''}`}
    slidesPerView={slidesPerView}
    spaceBetween={gap}
    loop={loop}
    modules={[Pagination]}
    pagination={{ el: '.loyal-card-pagination', clickable: true }}
    onRealIndexChange={onRealIndexChange && (element => onRealIndexChange(element.activeIndex))}
  >
    {children}
    <div className="loyal-card-pagination" />
  </Swiper>
);
