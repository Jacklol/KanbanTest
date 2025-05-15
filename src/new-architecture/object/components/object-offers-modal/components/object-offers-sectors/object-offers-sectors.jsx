import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import { px } from '../../../../../utils';

export const ObjectOffersSectors = ({ sectors, setCurrentSector }) => {
  const [swiper, setSwiper] = useState(null);

  useEffect(() => {
    setCurrentSector(sectors?.[0]);
  }, [sectors]);
  const handleSlideChange = () => {
    if (swiper) {
      setCurrentSector(sectors[swiper.activeIndex]);
    }
  };

  const handleClick = index => {
    if (swiper) {
      swiper.slideTo(index);
    }
  };

  const getSortKey = val => {
    const match = val.match(/^([^\d]+)?(\d+)?(.*)?$/);
    const prefix = match?.[1] || '';
    const number = match?.[2] ? Number.parseInt(match[2], 10) : null;
    const suffix = match?.[3] || '';
    return { prefix, number, suffix };
  };
  const sortedSectors = [...(sectors ?? [])].sort((a, b) => {
    const aKey = getSortKey(a.number);
    const bKey = getSortKey(b.number);

    if (aKey.prefix < bKey.prefix) return -1;
    if (aKey.prefix > bKey.prefix) return 1;

    if (aKey.number !== null && bKey.number !== null) {
      if (aKey.number < bKey.number) return -1;
      if (aKey.number > bKey.number) return 1;
    }

    return aKey.suffix.localeCompare(bKey.suffix);
  });

  return (
    <div className="w-full" style={{ height: px(46) }}>
      <Swiper
        onSlideChange={handleSlideChange}
        onSwiper={setSwiper}
        spaceBetween={0}
        slidesPerView={5}
        centeredSlides
      >
        {sortedSectors?.map((sector, index) => (
          <SwiperSlide key={sector.id}>
            {({ isActive }) => (
              <div
                aria-hidden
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
                onClick={() => handleClick(index)}
              >
                {sector?.number}
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ObjectOffersSectors;
