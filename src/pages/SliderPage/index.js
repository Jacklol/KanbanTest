import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Navigation, Pagination, Zoom } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { StyledVideo } from '../../components';
import { Icon } from '../../components/Icon';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';

export const SliderPage = () => {
  const navigate = useNavigate();
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const [screenHeight, setScreenHeight] = useState(window.innerHeight);
  const [screenWidthHorizontal, setScreenWidthHorizontal] = useState(false);
  const [screenWidthVertical, setScreenWidthVertical] = useState(true);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const { state } = useLocation();
  const closePopup = () => {
    if (state?.isOpen) {
      navigate(-1, { state: { ...state, isOpen: true } });
      document.body.classList.remove('horizontal');
    } else {
      navigate(-1);
      document.body.classList.remove('horizontal');
    }
  };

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

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    if (screenWidthHorizontal && closePopup) {
      document.body.classList.add('horizontal');
    }
  }, [screenWidthHorizontal]);
  return (
    <div className={`${screenWidthHorizontal ? '' : 'global-container'}`}>
      <main>
        <div className={`home_page-hero-popup  ${screenWidthHorizontal && 'horizontal'}`}>
          <div className="home_page-hero-popup-overflow">
            <div className={` ${screenWidthHorizontal && 'home_page-hero-popup horizontal'}`}>
              <div
                className="absolute right-0 top-0"
                style={{
                  height: !screenWidthHorizontal && px(50),
                  width: !screenWidthHorizontal && px(50),
                }}
                aria-hidden
                onClick={closePopup}
              >
                <div
                  className={`${
                    screenWidthHorizontal
                      ? 'search-menu-item-preferences-closeHorizontal'
                      : 'search-menu-item-preferences-close'
                  }`}
                >
                  <Icon type={TypesIcon.CROSS} width={px(17)} height={px(17)} viewBox="0 0 17 17" />
                </div>
              </div>

              <div
                className={`home_page-hero-popup-content ${screenWidthHorizontal && 'horizontal'}`}
              >
                {!screenWidthHorizontal && <h3>Фото. Видео</h3>}
                <Swiper
                  spaceBetween={0}
                  modules={[Navigation, Pagination, Zoom]}
                  pagination={{ clickable: true }}
                  navigation={{
                    prevEl: '.popup-arrow-prev',
                    nextEl: '.popup-arrow-next',
                  }}
                  className="home_page-hero horizontal"
                  ref={sliderRef}
                  zoom
                >
                  {state?.images?.map((img, i) => (
                    <SwiperSlide key={i}>
                      <div
                        className="swiper-zoom-container"
                        style={{ height: screenWidthHorizontal && '100%' }}
                      >
                        {img.type === 'image' ? (
                          <img src={img.src} className="slider__image" alt={`slider-${i}`} />
                        ) : img.type === 'youtube' ? (
                          <div
                            className="swiper-youtube"
                            style={{ height: screenWidthHorizontal && '100%' }}
                          >
                            <StyledVideo src={img.src} />
                          </div>
                        ) : null}
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                <div
                  className="swiper-button-prev popup-arrow-prev  "
                  style={{
                    marginTop: px(0),
                    top: !screenWidthHorizontal && '65%',
                  }}
                />

                <div
                  className="swiper-button-next popup-arrow-next "
                  style={{
                    marginTop: px(0),
                    top: !screenWidthHorizontal && '65%',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
