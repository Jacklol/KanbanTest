import { px } from '@utils';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

export const ObjectOffersIcons = ({ icons }) => (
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
    <Swiper spaceBetween={8} slidesPerView={6}>
      {icons
        ?.filter(icon => icon.visible === true)
        .sort((a, b) => {
          if (a.active && (a.label === 'ЗИМНЯЯ СО ЛЬДА' || a.label === 'FREE ZONE')) {
            return -1;
          }
          if (a.active && (b.label === 'ЗИМНЯЯ СО ЛЬДА' || b.label === 'FREE ZONE')) {
            return 1;
          }
          if (a.active && !b.active) {
            return -1;
          }
          if (!a.active && b.active) {
            return 1;
          }
          return 0;
        })
        .map(icon => (
          <SwiperSlide key={icon?.id}>
            <div
              className={`flex items-center justify-center rounded-[15%] border-[1px] border-solid border-[#444444] ${
                icon?.active ? '' : 'opacity-30'
              }`}
              style={{ width: px(42), height: px(43) }}
            >
              <div
                className="active flex items-center justify-center"
                style={{ width: px(42), height: px(43) }}
              >
                {icon?.element}
              </div>
            </div>
          </SwiperSlide>
        ))}
    </Swiper>
  </div>
);

export default ObjectOffersIcons;
