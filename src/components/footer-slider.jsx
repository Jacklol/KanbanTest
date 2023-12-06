import React, { useState } from 'react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Icon } from './Icon';
import { px } from '../constants/Px';
import {  Pagination } from 'swiper/modules';

export const FooterSlider = ({slides,cards,slidesPerView,gap,loop,pagination}) => {
  const [activeIndex, setActiveIndex] = useState(0);
console.log('activeIndex')
  return (
    <Swiper
      className={`swiper-wrapper ${cards ? 'pagination' : ''}`}
      slidesPerView={slidesPerView}
      spaceBetween={gap}
      loop={loop}
      modules={[Pagination]}
      pagination={pagination &&{ clickable:true}}
      onRealIndexChange={(element) => setActiveIndex(element.activeIndex)}
    >
      {cards
        ? slides.map((item) => (
            <SwiperSlide className='swiper-slide'>
              <div
                style={{
                  width: px(135),
                  height: px(100),
                }}
              >
                {' '}
                {item}
              </div>
            </SwiperSlide>
          ))
        : slides.map((item) => (
            <SwiperSlide className='swiper-slide'>
              <div className={`footer__payment-methods-images-img ${item.className}`}>
                <Icon
                  type={item.type}
                  width={item.width}
                  height={item.height}
                  viewBox={item.viewBox}
                />
              </div>
            </SwiperSlide>
          ))}
    </Swiper>
  );
};