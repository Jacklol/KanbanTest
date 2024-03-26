/* eslint-disable import/no-unresolved */
import 'swiper/scss';

import jsPDF from 'jspdf';
import React, { useEffect, useRef, useState } from 'react';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { amiriFont } from '../constants/Font';
import { Icon } from '../new-architecture/shared';
import { numberPx, px } from '../new-architecture/utils';
import { TypesIcon } from '../types/TypesIcon';

const Slide = ({ slide }) => {
  const [isHover, setIsHover] = useState(false);

  return (
    <div className="relative">
      <div
        className="absolute"
        style={{
          zIndex: 10,
          top: px(20),
          right: px(-5),
          width: px(59),
          height: px(32),
          backgroundColor: 'red',
          color: 'white',
          fontSize: px(15),
          lineHeight: px(32),
          textAlign: 'center',
        }}
      >
        <span>PDF</span>
      </div>
      <div
        style={{ position: 'relative', overflow: 'hidden' }}
        onMouseOver={() => setIsHover(true)}
        onFocus={() => setIsHover(true)}
        onMouseEnter={() => setIsHover(true)}
        onMouseOut={() => setIsHover(false)}
        onBlur={() => setIsHover(false)}
        onMouseLeave={() => setIsHover(false)}
      >
        <img
          aria-hidden
          style={{ width: '100%' }}
          src={slide.src}
          className="sliderMaps__image_maps"
          alt={`slider-${slide.title}`}
        />
        <p
          aria-hidden
          className="flex items-center justify-center"
          style={{
            cursor: 'pointer',
            backgroundColor: '#313131',
            position: 'absolute',
            bottom: isHover ? 0 : '-100%',
            color: 'white',
            textAlign: 'center',
            fontSize: numberPx(15),
            width: '100%',
            transition: '0.3s',
            gap: px(13),
          }}
          onClick={() => {
            // eslint-disable-next-line new-cap
            const doc = new jsPDF();
            doc.addFileToVFS('Amiri-Regular.ttf', amiriFont);
            doc.addFont('Amiri-Regular.ttf', 'Amiri', 'normal');
            doc.setFont('Amiri');
            doc.addImage(slide.src, 'png', 35, 20, 141, 215);
            doc.setFontSize(20);
            doc.setTextColor(0, 0, 0);
            doc.text(slide.title, 35, 255);
            doc.save('doc.pdf');
          }}
        >
          <span>
            <Icon
              type={TypesIcon.ARROWDOWNLOAD}
              width={px(6.669)}
              height={px(10.003)}
              viewBox="0 0 6.669 10.003"
            />
          </span>
          <span>СКАЧАТЬ</span>
        </p>
      </div>
    </div>
  );
};

export const SliderMaps = ({ images }) => {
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
      spaceBetween={8}
      slidesPerView={2}
      modules={[Pagination]}
      pagination={{ clickable: true }}
      className={`home_page-heroadd ${
        (screenWidthVertical || screenWidthHorizontal) && 'horizontal'
      }`}
      ref={sliderRef}
      onRealIndexChange={element => setActiveIndex(element.activeIndex)}
    >
      {images?.map(img => (
        <SwiperSlide key={img.src}>
          <Slide slide={img} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default SliderMaps;
