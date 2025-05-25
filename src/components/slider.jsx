/* eslint-disable sonarjs/cognitive-complexity */
/* eslint-disable no-unused-expressions */
/* eslint-disable unicorn/no-null */
/* eslint-disable import/no-unresolved */
import 'swiper/scss';

import { COLORS } from '@colors';
import { HeroSearch } from '@components/hero-search';
// eslint-disable-next-line import/no-cycle
import { SliderModal } from '@components/SliderModal';
import { StateContext } from '@components/state-provider';
import { StyledVideo } from '@components/styled-video';
import { px } from '@constants/Px';
import { authActiveIdSelector } from '@selectors/auth';
import { emptyIndexObjectSelector } from '@selectors/get-event';
import { TypesIcon } from '@types/TypesIcon';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { CircleButton } from '@/new-architecture/shared';

const SliderModes = {
  Page: 'page',
  Modal: 'modal',
};

const ImgTypes = {
  YOUTUBE: 'youtube',
  IMAGE: 'image',
  BLUE_BG: 'blueBg',
  LOGO: 'LOGO',
  POSTCARD: 'POSTCARD',
  GAME: 'GAME',
  SERVICE: 'SERVICE',
  RECREATION: 'RECREATION',
  GALLERY: 'GALLERY',
  MAP: 'MAP',
  SCHEMA: 'SCHEMA',
};

const EmptyIndexCircleButton = (emptyIndex = 0, onClick = () => {}) => {
  if (emptyIndex !== -1) {
    return (
      <CircleButton
        onClick={onClick}
        icon={{
          type: TypesIcon.ADDPLUS,
          // eslint-disable-next-line sonarjs/no-duplicate-string
          viewBox: '0 0 26.95 26.95',
          width: px(26.95),
          height: px(26.95),
          fill: COLORS.blueVivid,
        }}
      />
    );
  }
};

export const Slider = ({
  mode = SliderModes.Page,
  images,
  setShowSearch,
  sliderInRegistrationCard,
  sliderInObjectCard,
  index,
  map,
  setIndex,
  setStyledComponent,
  gallery,
  setAddSlide,
  openModal,
  prevModalOpen,
  loop,
}) => {
  const navigate = useNavigate();
  const id = useSelector(authActiveIdSelector);

  const [selectedSlideIndex, setSelectedSlideIndex] = useState(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [screenWidthHorizontal, setScreenWidthHorizontal] = useState(false);
  const [screenWidthVertical, setScreenWidthVertical] = useState(true);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const [screenHeight, setScreenHeight] = useState(window.innerHeight);
  const [activeIndex, setActiveIndex] = useState(0);
  const { handleShow } = useContext(StateContext);
  const sliderReference = useRef(null);
  const emptyIndex = useSelector(emptyIndexObjectSelector);
  const [sliderModalOpen, setSliderModalOpen] = useState(false);
  const openSliderModal = () => setSliderModalOpen(true);
  const closeSliderModal = () => setSliderModalOpen(false);

  const swiper = useRef();

  useEffect(() => {
    swiper.current.autoplay[loop ? 'start' : 'stop']();
  }, [loop]);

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
      if (
        sliderReference.current &&
        !sliderReference.current.contains(e.target) &&
        isVideoPlaying
      ) {
        setIsVideoPlaying(false);
      }
    };
    window.addEventListener('click', handleOutsideClick);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('click', handleOutsideClick);
    };
  }, [screenWidth, screenHeight, isVideoPlaying]);

  const openPopup = inx => {
    setSelectedSlideIndex(inx);
    if (mode === SliderModes.Page) {
      navigate('/slider', { state: { images, isOpen: prevModalOpen, loop } });
    } else {
      openSliderModal();
    }
  };

  const navigationSwiper = useMemo(
    () =>
      screenWidthHorizontal
        ? {
            prevEl: '.popup-arrow-prev',
            nextEl: '.popup-arrow-next',
          }
        : {
            prevEl: '.swiper-button-prev',
            nextEl: '.swiper-button-next',
          },
    [screenWidthHorizontal],
  );

  const classNameSwiper = useMemo(
    () => `home_page-hero   ${(screenWidthVertical || screenWidthHorizontal) && 'horizontal'}`,
    [screenWidthVertical, screenWidthHorizontal],
  );

  const emptyIndexCircleButtonHander = () => {
    setIndex(emptyIndex);
    handleShow();
    setStyledComponent('Attachment');
  };

  return (
    <>
      <Swiper
        loop={loop}
        /* eslint-disable-next-line no-return-assign */
        onSwiper={instance => (swiper.current = instance)}
        /* autoplay={{ delay: 3000, disableOnInteraction: false }} */
        spaceBetween={0}
        modules={[Navigation, Pagination, Autoplay]}
        pagination={{ clickable: true }}
        navigation={navigationSwiper}
        className={classNameSwiper}
        initialSlide={index}
        ref={sliderReference}
        onRealIndexChange={element => {
          setActiveIndex(element.activeIndex);
          if (index !== null && index !== undefined) setIndex(element.activeIndex);
          else setActiveIndex(element.activeIndex);
        }}
      >
        {images?.map((img, index_) => (
          // eslint-disable-next-line react/no-array-index-key
          <SwiperSlide key={index_} style={{ overflow: 'hidden' }}>
            {img.type === ImgTypes.IMAGE ? (
              <img
                src={img.src}
                className="slider__image"
                alt={`slider-${index_}`}
                onClick={() => openPopup(index_)}
                aria-hidden
                loading={index_ === 0 ? 'eager' : 'lazy'}
              />
            ) : null}

            {img.type === ImgTypes.YOUTUBE ? (
              <div className="swiper-youtube">
                <StyledVideo src={img.src} />
              </div>
            ) : null}

            {img.type === ImgTypes.BLUE_BG ? (
              <div
                className="relative flex w-full items-center justify-center bg-[#B6DAFD]"
                style={{ height: px(290) }}
              >
                <CircleButton
                  onClick={() => {
                    handleShow();
                    if (openModal) openModal();
                    gallery
                      ? setStyledComponent('Gallery')
                      : map
                        ? setStyledComponent('Map')
                        : setStyledComponent('Attachment');
                  }}
                  icon={{
                    type: TypesIcon.PENSIL,
                    // eslint-disable-next-line sonarjs/no-duplicate-string
                    viewBox: '0 0 18.51 23.873',
                    width: px(18.51),
                    height: px(23.873),
                    fill: COLORS.white,
                    stroke: COLORS.blueVivid,
                  }}
                />
                {emptyIndex !== -1 && (
                  <CircleButton
                    onClick={() => {
                      /* setIndex(emptyIndex); */
                      handleShow();
                      if (openModal) openModal();
                      setAddSlide(true);
                      gallery
                        ? setStyledComponent('Gallery')
                        : map
                          ? setStyledComponent('Map')
                          : setStyledComponent('Attachment');
                    }}
                    icon={{
                      type: TypesIcon.ADDPLUS,
                      // eslint-disable-next-line sonarjs/no-duplicate-string
                      viewBox: '0 0 26.95 26.95',
                      width: px(26.95),
                      height: px(26.95),
                      fill: COLORS.blueVivid,
                    }}
                  />
                )}
              </div>
            ) : null}

            {img.type === ImgTypes.LOGO ? (
              <div
                className="relative flex w-full items-center justify-center bg-[#B6DAFD]"
                style={{ height: px(290), width: '100%' }}
              >
                <CircleButton
                  onClick={() => {
                    setIndex(0);
                    handleShow();
                    setStyledComponent('Attachment');
                  }}
                  icon={{
                    type: TypesIcon.PENSIL,
                    viewBox: '0 0 18.51 23.873',
                    width: px(18.51),
                    height: px(23.873),
                    fill: COLORS.blueVivid,
                  }}
                />
                <EmptyIndexCircleButton
                  emptyIndex={emptyIndex}
                  onClick={() => {
                    emptyIndexCircleButtonHander();
                  }}
                />
                <img
                  src={img.src}
                  className="slider__image"
                  style={{
                    width: px(130),
                    height: px(130),
                    borderRadius: px(15),
                  }}
                  alt={`slider-${index_}`}
                  loading={index_ === 0 ? 'eager' : 'lazy'}
                />
              </div>
            ) : null}

            {img.type === ImgTypes.POSTCARD ? (
              <div
                className="relative flex w-full items-center justify-center bg-[#B6DAFD]"
                style={{ height: px(290), width: '100%' }}
              >
                <CircleButton
                  onClick={() => {
                    setIndex(1);
                    handleShow();
                    setStyledComponent('Attachment');
                  }}
                  icon={{
                    type: TypesIcon.PENSIL,
                    viewBox: '0 0 18.51 23.873',
                    width: px(18.51),
                    height: px(23.873),
                    fill: COLORS.blueVivid,
                  }}
                />
                <EmptyIndexCircleButton
                  emptyIndex={emptyIndex}
                  onClick={() => {
                    emptyIndexCircleButtonHander();
                  }}
                />
                <img
                  src={img.src}
                  className="slider__image"
                  style={{
                    width: px(141),
                    height: px(110),
                    borderRadius: px(0),
                  }}
                  alt={`slider-${index_}`}
                  loading={index_ === 0 ? 'eager' : 'lazy'}
                />
              </div>
            ) : null}

            {img.type === 'BANNER' ? (
              <div
                className="relative flex w-full items-center justify-center bg-[#B6DAFD]"
                style={{ height: px(290), width: '100%' }}
              >
                <CircleButton
                  onClick={() => {
                    setIndex(2);
                    handleShow();
                    setStyledComponent('Attachment');
                  }}
                  icon={{
                    type: TypesIcon.PENSIL,
                    viewBox: '0 0 18.51 23.873',
                    width: px(18.51),
                    height: px(23.873),
                    fill: COLORS.blueVivid,
                  }}
                />
                <EmptyIndexCircleButton
                  emptyIndex={emptyIndex}
                  onClick={() => {
                    emptyIndexCircleButtonHander();
                  }}
                />
                <img
                  src={img.src}
                  className="slider__image"
                  style={{
                    width: px(320),
                    height: px(183),
                  }}
                  alt={`slider-${index_}`}
                  loading={index_ === 0 ? 'eager' : 'lazy'}
                />
              </div>
            ) : null}
            {img.type === ImgTypes.GAME ||
            img.type === ImgTypes.SERVICE ||
            img.type === ImgTypes.RECREATION ? (
              <div
                className="relative flex w-full items-center justify-center bg-[#B6DAFD]"
                style={{ height: px(290), width: '100%' }}
              >
                <CircleButton
                  onClick={() => {
                    setIndex(
                      img.type === ImgTypes.GAME ? 3 : img.type === ImgTypes.SERVICE ? 5 : 4,
                    );
                    handleShow();
                    setStyledComponent('Attachment');
                  }}
                  icon={{
                    type: TypesIcon.PENSIL,
                    viewBox: '0 0 18.51 23.873',
                    width: px(18.51),
                    height: px(23.873),
                    fill: COLORS.blueVivid,
                  }}
                />
                <EmptyIndexCircleButton
                  emptyIndex={emptyIndex}
                  onClick={() => {
                    emptyIndexCircleButtonHander();
                  }}
                />
                <img
                  src={img.src}
                  className="slider__image"
                  style={{
                    width: px(141),
                    height: px(110),
                    borderTopLeftRadius: px(15),
                    borderTopRightRadius: px(15),
                  }}
                  alt={`slider-${index_}`}
                  loading={index_ === 0 ? 'eager' : 'lazy'}
                />
              </div>
            ) : null}

            {img.type === ImgTypes.GALLERY ? (
              <div
                className="relative flex w-full items-center justify-center bg-[#B6DAFD]"
                style={{ height: px(290), width: '100%' }}
              >
                <CircleButton
                  onClick={() => {
                    setAddSlide(false);
                    handleShow();
                    openModal();
                    setStyledComponent('Gallery');
                  }}
                  icon={{
                    type: TypesIcon.PENSIL,
                    viewBox: '0 0 18.51 23.873',
                    width: px(18.51),
                    height: px(23.873),
                    fill: COLORS.blueVivid,
                  }}
                />
                <CircleButton
                  onClick={() => {
                    setAddSlide(true);
                    setIndex(gallery ? null : emptyIndex);
                    handleShow();
                    if (openModal) openModal();
                    setStyledComponent('Gallery');
                  }}
                  icon={{
                    type: TypesIcon.ADDPLUS,
                    viewBox: '0 0 26.95 26.95',
                    width: px(26.95),
                    height: px(26.95),
                    fill: COLORS.blueVivid,
                  }}
                />
                <img
                  src={img.src}
                  className="slider__image"
                  style={{
                    width: px(320),
                    height: px(290),
                  }}
                  alt={`slider-${index_}`}
                  loading={index_ === 0 ? 'eager' : 'lazy'}
                />
              </div>
            ) : null}

            {img.type === ImgTypes.MAP ? (
              <div
                className="relative flex w-full items-center justify-center bg-[#B6DAFD]"
                style={{ height: px(290), width: '100%' }}
              >
                <CircleButton
                  onClick={() => {
                    setAddSlide(false);
                    handleShow();
                    if (openModal) openModal();
                    setStyledComponent('Map');
                  }}
                  icon={{
                    type: TypesIcon.PENSIL,
                    viewBox: '0 0 18.51 23.873',
                    width: px(18.51),
                    height: px(23.873),
                    fill: COLORS.blueVivid,
                  }}
                />
                <CircleButton
                  onClick={() => {
                    setAddSlide(true);
                    setIndex(map ? null : emptyIndex);
                    handleShow();
                    openModal();
                    setStyledComponent('Map');
                  }}
                  icon={{
                    type: TypesIcon.ADDPLUS,
                    viewBox: '0 0 26.95 26.95',
                    width: px(26.95),
                    height: px(26.95),
                    fill: COLORS.blueVivid,
                  }}
                />
                <img
                  src={img.src}
                  className="slider__image"
                  style={{
                    width: px(320),
                    height: px(290),
                  }}
                  alt={`slider-${index_}`}
                  loading={index_ === 0 ? 'eager' : 'lazy'}
                />
              </div>
            ) : null}

            {img.type === ImgTypes.SCHEMA ? (
              <div
                className="relative flex w-full items-center justify-center bg-[#B6DAFD]"
                style={{ height: px(290), width: '100%' }}
              >
                <CircleButton
                  onClick={() => {
                    navigate(`/object-description/${id}/shema/new`);
                  }}
                  icon={{
                    type: TypesIcon.ADDPLUS,
                    viewBox: '0 0 26.95 26.95',
                    width: px(26.95),
                    height: px(26.95),
                    fill: COLORS.blueVivid,
                  }}
                />
                <img
                  src={img.src}
                  className="slider__image"
                  style={{
                    width: px(141),
                    height: px(216),
                  }}
                  alt={`slider-${index_}`}
                  loading={index_ === 0 ? 'eager' : 'lazy'}
                />
              </div>
            ) : null}

            {Object.values(ImgTypes).includes(img.type) ? null : (
              <div
                className="relative flex w-full items-center justify-center bg-[#B6DAFD]"
                style={{ height: px(290), width: '100%' }}
              >
                <CircleButton
                  onClick={handleShow}
                  icon={{
                    type: TypesIcon.PENSIL,
                    viewBox: '0 0 18.51 23.873',
                    width: px(18.51),
                    height: px(23.873),
                    fill: COLORS.blueVivid,
                  }}
                />
                <EmptyIndexCircleButton
                  emptyIndex={emptyIndex}
                  onClick={() => {
                    setIndex(emptyIndex);
                    handleShow();
                  }}
                />
                <img
                  src={img.src}
                  className="slider__image"
                  style={{
                    width: px(130),
                    height: px(130),
                    borderRadius: px(15),
                  }}
                  alt={`slider-${index_}`}
                  loading={index_ === 0 ? 'eager' : 'lazy'}
                />
              </div>
            )}
          </SwiperSlide>
        ))}

        <>
          <div className="swiper-button-prev" />
          <div className="swiper-button-next" />
          {(index !== null &&
            index !== undefined &&
            !sliderInRegistrationCard &&
            !sliderInObjectCard &&
            index === 0) ||
          (!sliderInRegistrationCard &&
            !sliderInObjectCard &&
            activeIndex === 0 &&
            setShowSearch) ? (
            <HeroSearch setShowSearch={setShowSearch} />
          ) : null}
        </>
      </Swiper>
      {mode === SliderModes.Modal ? (
        <SliderModal
          open={sliderModalOpen}
          onClose={closeSliderModal}
          loop={loop}
          images={images}
        />
      ) : null}
    </>
  );
};

export default Slider;
