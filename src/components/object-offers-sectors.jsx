import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import { px } from '../constants/Px';

export const ObjectOffersSectors = ({ sectors }) => (
  <div className="w-full" style={{ minHeight: px(50) }}>
    <Swiper spaceBetween="0" slidesPerView="5" centeredSlides="true" loop="true" effect="slide">
      {sectors?.map(sector => (
        <SwiperSlide key={sector.id}>
          {({ isActive }) => (
            <div
              className={`flex items-center justify-center ${
                isActive ? 'text-[#39CA1C]' : 'text-[#707070]'
              }`}
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                fontWeight: 400,
                paddingTop: px(10),
                paddingBottom: px(10),
              }}
            >
              {sector.number}
            </div>
          )}
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
);

export default ObjectOffersSectors;
