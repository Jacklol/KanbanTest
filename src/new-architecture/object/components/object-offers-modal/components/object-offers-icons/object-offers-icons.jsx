import { px } from '@utils';
import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

export const ObjectOffersIcons = ({ icons }) => {
  const [swiper, setSwiper] = useState(null);

  useEffect(() => {
    if (swiper) {
      swiper.slideTo(0);
    }
  }, [icons]);

  return (
    <div
      className="w-full"
      style={{
        gap: px(8),
        marginTop: px(10),
        marginBottom: px(20),
        height: px(43),
        paddingLeft: px(15),
        paddingRight: px(15),
      }}
    >
      <Swiper onSwiper={setSwiper} spaceBetween={8} slidesPerView={6}>
        {icons.map(icon => (
          <SwiperSlide key={icon?.key}>
            <div
              className={`flex items-center justify-center rounded-[15%] border-[1px] border-solid border-[#444444] ${
                icon?.active === true ? '' : 'opacity-30'
              }`}
              style={{ width: px(42), height: px(43) }}
            >
              <div
                className="active flex items-center justify-center"
                style={{ width: px(42), height: px(43) }}
              >
                {icon?.icon}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ObjectOffersIcons;
