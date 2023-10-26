import { useLocation, useNavigate } from 'react-router-dom';

import {
  default as sliderImage1,
  default as sliderImage2,
  default as sliderImage3,
  default as sliderImage4,
  default as sliderImage5,
} from "@assets/images/slider/1.png";
import { useEffect, useRef, useState } from 'react';
import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import Video from '../../components/Video';

const images=[
  { type: 'image', src: sliderImage1 },
  { type: 'image', src: sliderImage2 },
  { type: 'image', src: sliderImage3 },
  { type: 'image', src: sliderImage4 },
  { type: 'youtube', src: '/video-example.mp4' },
  { type: 'image', src: sliderImage5 },
];

export const SliderPage = () => {
  const navigate = useNavigate();
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const [screenHeight, setScreenHeight] = useState(window.innerHeight);
  const [screenWidthHorizontal, setScreenWidthHorizontal] = useState(false);
  const [screenWidthVertical, setScreenWidthVertical] = useState(true);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);


  const closePopup = () => {
    navigate(-1);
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

    const handleOutsideClick = (e) => {
      if (
        sliderRef.current &&
        !sliderRef.current.contains(e.target) &&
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

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className='global-container'>
      <main>     
        <div
          className={`home_page-hero-popup  ${
            screenWidthHorizontal && 'horizontal'
          }`}
        >
          <div className='home_page-hero-popup-overflow'>
            <div
              className='search-menu-item-preferences-close'
              onClick={closePopup}
            >
              {screenWidthVertical ? (
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='17'
                  height='17'
                  viewBox='0 0 17 17'
                >
                  <g id='cancel' transform='translate(-2209 1344.999)'>
                    <g
                      id='Сгруппировать_39'
                      data-name='Сгруппировать 39'
                      transform='translate(2209 -1344.999)'
                    >
                      <path
                        id='Контур_32'
                        data-name='Контур 32'
                        d='M9.439,8.5l7.366-7.366A.664.664,0,1,0,15.866.2L8.5,7.562,1.133.2a.664.664,0,1,0-.939.939L7.561,8.5.194,15.867a.664.664,0,0,0,.939.939L8.5,9.44l7.366,7.366a.664.664,0,0,0,.939-.939Z'
                        transform='translate(0 -0.001)'
                      ></path>
                    </g>
                  </g>
                </svg>
              ) : (
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='17'
                  height='17'
                  viewBox='0 0 17 17'
                >
                  <g id='cancel' transform='translate(-2209 1344.999)'>
                    <g
                      id='Сгруппировать_39'
                      data-name='Сгруппировать 39'
                      transform='translate(2209 -1344.999)'
                    >
                      <path
                        id='Контур_32'
                        data-name='Контур 32'
                        d='M9.439,8.5l7.366-7.366A.664.664,0,1,0,15.866.2L8.5,7.562,1.133.2a.664.664,0,1,0-.939.939L7.561,8.5.194,15.867a.664.664,0,0,0,.939.939L8.5,9.44l7.366,7.366a.664.664,0,0,0,.939-.939Z'
                        transform='translate(0 -0.001)'
                      ></path>
                    </g>
                  </g>
                </svg>
              )}
            </div>

            <div
              className={` ${
                screenWidthHorizontal && 'home_page-hero-popup horizontal'
              }`}
            >
              <div
                className={`home_page-hero-popup-content ${
                  screenWidthHorizontal && 'horizontal'
                }`}
              >
                {!screenWidthHorizontal && <h3>Фото. Видео</h3>}
                <Swiper
                  spaceBetween={0}
                  modules={[Navigation, Pagination]}
                  pagination={{ clickable: true }}
                  navigation={{
                    prevEl: '.popup-arrow-prev',
                    nextEl: '.popup-arrow-next',
                  }}
                  className='home_page-hero horizontal'
                  ref={sliderRef}
                >
                  {images.map((img, i) => (
                    <SwiperSlide key={i}>
                      {img.type === 'image' ? (
                        <img
                          src={img.src}
                          className='slider__image'
                          alt={`slider-${i}`}
                        />
                      ) : img.type === 'youtube' ? (
                        <div className='swiper-youtube'>
                          <Video src={img.src} />
                        </div>
                      ) : null}
                    </SwiperSlide>
                  ))}
                </Swiper>
                <div className='swiper-button-prev popup-arrow-prev' />
                <div className='swiper-button-next popup-arrow-next' />
              </div>
            </div>
          </div>
        </div>    
      </main>
      </div>
  );
};
