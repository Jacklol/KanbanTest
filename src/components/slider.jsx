import React, { useContext, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/scss';
import { HeroSearch } from './hero-search';
import StyledVideo from './styled-video';
import { px } from '../constants/Px';
import RoundedButton from './rounded-button';
import { Icon } from './Icon';
import { TypesIcon } from '../types/TypesIcon';
import { StateContext } from './state-provider';


export const Slider = ({ images, setShowSearch, sliderInRegistrationCard, index, setIndex }) => {
  const navigate = useNavigate();
  const [selectedSlideIndex, setSelectedSlideIndex] = useState(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [screenWidthHorizontal, setScreenWidthHorizontal] = useState(false);
  const [screenWidthVertical, setScreenWidthVertical] = useState(true);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const [screenHeight, setScreenHeight] = useState(window.innerHeight);
  const [activeIndex, setActiveIndex] = useState(0);
  const { showSearch, show, handleClose, handleShow } = useContext(StateContext);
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
      onRealIndexChange={(element) => {setActiveIndex(element.activeIndex)
        setIndex(element.activeIndex)
      }}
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
          ) : img.type === 'blueBg'?(<div className='bg-[#B6DAFD] w-full flex justify-center items-center' style={{height:px(290)}} ><RoundedButton bgShadow>
            <Icon
              onClick={handleShow}
              type={TypesIcon.PENSIL}
              viewBox={'0 0 18.51 23.873'}
              width={px(18.51)}
              height={px(23.873)}
              fill={'#0A84FE'}
            />
          </RoundedButton></div>
          ) : img.type === 'LOGO' ? (<div className='relative bg-[#B6DAFD] w-full flex justify-center items-center' style={{height:px(290), width: '100%'}} ><RoundedButton bgShadow className="absolute" style={{top: px(120), left: px(135), zIndex: 5 }}>
            <Icon
              onClick={handleShow}
              type={TypesIcon.PENSIL}
              viewBox={'0 0 18.51 23.873'}
              width={px(18.51)}
              height={px(23.873)}
              fill={'#0A84FE'}
            />
          </RoundedButton>
          <img
              src={img.src}
              className='slider__image'
              style={{
                width: px(130),
                height: px(130),
                borderRadius: px(15),
              }}
              alt={`slider-${i}`}
            />
          </div>) : img.type === 'BANNER' ? (<div className='relative bg-[#B6DAFD] w-full flex justify-center items-center' style={{height:px(290), width: '100%'}} ><RoundedButton bgShadow className="absolute" style={{top: px(120), left: px(135), zIndex: 5 }}>
            <Icon
              onClick={handleShow}
              type={TypesIcon.PENSIL}
              viewBox={'0 0 18.51 23.873'}
              width={px(18.51)}
              height={px(23.873)}
              fill={'#0A84FE'}
            />
          </RoundedButton>
          <img
              src={img.src}
              className='slider__image'
              style={{
                width: px(320),
                height: px(183),
              }}
              alt={`slider-${i}`}
            />
          </div>) : img.type === 'GAME' || img.type === 'SERVICE' || img.type === 'RECREATION' ? (<div className='relative bg-[#B6DAFD] w-full flex justify-center items-center' style={{height:px(290), width: '100%'}} ><RoundedButton bgShadow className="absolute" style={{top: px(120), left: px(135), zIndex: 5 }}>
            <Icon
              onClick={handleShow}
              type={TypesIcon.PENSIL}
              viewBox={'0 0 18.51 23.873'}
              width={px(18.51)}
              height={px(23.873)}
              fill={'#0A84FE'}
            />
          </RoundedButton>
          <img
              src={img.src}
              className='slider__image'
              style={{
                width: px(141),
                height: px(110),
                borderTopLeftRadius: px(15),
                borderTopRightRadius: px(15),
              }}
              alt={`slider-${i}`}
            />
          </div>) : (<div className='relative bg-[#B6DAFD] w-full flex justify-center items-center' style={{height:px(290), width: '100%'}} ><RoundedButton bgShadow className="absolute" style={{top: px(120), left: px(135), zIndex: 5 }}>
            <Icon
              onClick={handleShow}
              type={TypesIcon.PENSIL}
              viewBox={'0 0 18.51 23.873'}
              width={px(18.51)}
              height={px(23.873)}
              fill={'#0A84FE'}
            />
          </RoundedButton>
          <img
              src={img.src}
              className='slider__image'
              style={{
                width: px(130),
                height: px(130),
                borderRadius: px(15),
              }}
              alt={`slider-${i}`}
            />
          </div>)}
        </SwiperSlide>
      ))}

      <>
        <div className='swiper-button-prev' />
        <div className='swiper-button-next' />
        {!sliderInRegistrationCard ? (
          index === 0 ? (
            <HeroSearch setShowSearch={setShowSearch} />
          ) : null
        ) : null}
      </>
    </Swiper>
  );
};

export default Slider;
