/* eslint-disable import/no-unresolved */
import 'swiper/scss';

import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import { px } from '../new-architecture/utils';

const Slide = ({ slide }) => (
  <div style={{ position: 'relative', zIndex: 5 }}>
    <img src={slide.src} className="sliderNews__image" alt={`slider-${slide.title}`} />
    <div
      style={{
        position: 'absolute',
        top: px(38),
        width: '100%',
        height: px(166),
        paddingLeft: px(10),
        paddingRight: px(10),
        backgroundColor: '#FFFFFF',
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
    >
      <p
        style={{
          marginBottom: px(5),
          fontSize: px(20),
          lineHeight: px(26),
          color: '#000000',
          fontWeight: 400,
          textAlign: 'center',
        }}
      >
        {slide.title}
      </p>
      <p
        style={{
          marginBottom: px(5),
          fontSize: px(20),
          lineHeight: px(26),
          color: '#000000',
          textAlign: 'center',
        }}
      >
        {slide.subtitle}
      </p>
      <p
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          color: '#000000',
        }}
      >
        {slide.body}
      </p>
    </div>
  </div>
);

export const SliderNews = ({ images, news }) => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [screenWidthHorizontal, setScreenWidthHorizontal] = useState(false);
  const [screenWidthVertical, setScreenWidthVertical] = useState(true);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const [screenHeight, setScreenHeight] = useState(window.innerHeight);
  const [activeIndex, setActiveIndex] = useState(0);

  const sliderRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
      setScreenHeight(window.innerHeight);
    };
    window.addEventListener('resize', handleResize);
    setScreenWidth(window.innerWidth);
    setScreenHeight(window.innerHeight);

    const checkScreenConditions = () => {
      if (screenWidth < screenHeight) {
        setScreenWidthVertical(true);
        setScreenWidthHorizontal(false);
      } else if (screenHeight < screenWidth) {
        setScreenWidthHorizontal(true);
        setScreenWidthVertical(false);
      }
    };
    checkScreenConditions();

    const handleOutsideClick = e => {
      if (sliderRef.current && !sliderRef.current.contains(e.target) && isVideoPlaying) {
        setIsVideoPlaying(false);
      }
    };
    window.addEventListener('click', handleOutsideClick);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('click', handleOutsideClick);
    };
  }, [screenWidth, screenHeight, isVideoPlaying]);

  return (
    <Swiper
      slidesPerView={1.103}
      spaceBetween={10}
      centeredSlides
      className={`home_page-hero ${(screenWidthVertical || screenWidthHorizontal) && 'horizontal'}`}
      ref={sliderRef}
      onRealIndexChange={element => setActiveIndex(element.activeIndex)}
    >
      {images?.map(img => (
        <SwiperSlide key={img.title}>
          <Slide slide={img} news={news} />
          {/* <img src={img.src} className="sliderNews__image" alt={`slider-${i}`} /> */}
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default SliderNews;
