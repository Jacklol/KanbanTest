import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/scss';
import { HeroSearch } from './hero-search';
import StyledVideo from './styled-video';


export const Slider = ({ images, setShowSearch, sliderInRegistrationCard }) => {
  const navigate = useNavigate();
  const [selectedSlideIndex, setSelectedSlideIndex] = useState(null);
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

    const handleOutsideClick = (e) => {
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

  const openPopup = (index) => {
    setSelectedSlideIndex(index);
    navigate('/slider', { state: images });
  };

  return (
    <Swiper
      spaceBetween={0}
      modules={[Navigation, Pagination]}
      pagination={{ clickable: true }}
      navigation={
        !screenWidthHorizontal
          ? {
              prevEl: '.swiper-button-prev',
              nextEl: '.swiper-button-next',
            }
          : {
              prevEl: '.popup-arrow-prev',
              nextEl: '.popup-arrow-next',
            }
      }
      className={`home_page-hero   ${
        (screenWidthVertical || screenWidthHorizontal) && 'horizontal'
      }`}
      ref={sliderRef}
      onRealIndexChange={(element) => setActiveIndex(element.activeIndex)}
    >
      {images.map((img, i) => (
        <SwiperSlide key={i}>
          {img.type === 'image' ? (
            <img
              src={img.src}
              className='slider__image'
              alt={`slider-${i}`}
              onClick={sliderInRegistrationCard?null:() => openPopup(i)}
            />
          ) : img.type === 'youtube' ? (
            <div className='swiper-youtube'>
              <StyledVideo src={img.src} />
            </div>
          ) : null}
        </SwiperSlide>
      ))}

      <>
        <div className='swiper-button-prev' />
        <div className='swiper-button-next' />
        {!sliderInRegistrationCard ? (
          activeIndex === 0 ? (
            <HeroSearch setShowSearch={setShowSearch} />
          ) : null
        ) : null}
      </>
    </Swiper>
  );
};

export default Slider;
