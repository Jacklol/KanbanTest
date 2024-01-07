/* eslint-disable import/no-unresolved */
import 'swiper/scss';

import React, { useRef } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import { RoundedButton } from './rounded-button';

export const SingleSlider = ({ images }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const sliderReference = useRef(null);

  const handleNavigateShema = () => {
    navigate(`/object-description/${id}/shema/new`);
  };

  return (
    <Swiper
      spaceBetween={0}
      modules={[Navigation, Pagination]}
      pagination={{ clickable: true }}
      navigation={{
        prevEl: '.swiper-button-prev',
        nextEl: '.swiper-button-next',
      }}
      className="home_page-hero"
      ref={sliderReference}
    >
      {images.map((img, index) => (
        <SwiperSlide key={img?.id}>
          {img.type === 'blueBg' ? (
            <div
              className="relative flex w-full items-center justify-center bg-[#B6DAFD]"
              style={{ height: px(290) }}
            >
              <RoundedButton
                bgShadow
                className="absolute"
                style={{ top: px(120), left: px(135), zIndex: 5 }}
              >
                <Icon
                  onClick={handleNavigateShema}
                  type={TypesIcon.ADDPLUS}
                  viewBox="0 0 26.95 26.95"
                  width={px(26.95)}
                  height={px(26.95)}
                  fill="#0A84FE"
                />
              </RoundedButton>
            </div>
          ) : (
            <div
              className="relative flex w-full items-center justify-center bg-[#B6DAFD]"
              style={{ height: px(290), width: '100%' }}
            >
              <RoundedButton
                bgShadow
                className="absolute"
                style={{ top: px(120), left: px(105), zIndex: 5 }}
              >
                <Icon
                  type={TypesIcon.PENSIL}
                  viewBox="0 0 18.51 23.873"
                  width={px(18.51)}
                  height={px(23.873)}
                  fill="#0A84FE"
                />
              </RoundedButton>
              <RoundedButton
                bgShadow
                className="absolute"
                style={{ top: px(120), left: px(165), zIndex: 5 }}
              >
                <Icon
                  type={TypesIcon.SMALLBASKET}
                  viewBox="0 0 20.5 25.231"
                  width={px(20.5)}
                  height={px(25.231)}
                />
              </RoundedButton>

              <img
                src={img.src}
                className="slider__image"
                style={{
                  width: px(141),
                  height: px(110),
                  borderTopLeftRadius: px(15),
                  borderTopRightRadius: px(15),
                }}
                alt={`slider-${index}`}
              />
            </div>
          )}
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default SingleSlider;
