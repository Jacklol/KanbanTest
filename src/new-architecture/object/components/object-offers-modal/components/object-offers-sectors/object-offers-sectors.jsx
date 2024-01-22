import 'swiper/swiper-bundle.css';

import React, { useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import { px } from '../../../../../utils';

export const ObjectOffersSectors = ({ sectors, setCurrentSector }) => {
  const swiperRef = React.useRef(null);
  const handleSectorClick = (index, sector) => {
    setCurrentSector(sector);
    swiperRef.current.swiper.slideTo(index);
    console.log(sector);
  };

  return (
    <Swiper
      ref={swiperRef}
      spaceBetween={0}
      slidesPerView={5}
      loop
      effect="slide"
      allowTouchMove={false}
    >
      {sectors?.map((sector, index) => (
        <SwiperSlide key={sector.id}>
          {({ isActive }) => (
            <div
              aria-hidden
              onClick={() => handleSectorClick(index, sector)}
              className={`flex cursor-pointer items-center justify-center ${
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
  );
};

export default ObjectOffersSectors;
