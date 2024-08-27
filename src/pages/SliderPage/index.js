import { debounce } from 'lodash';
import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import { Autoplay, Navigation, Pagination, Zoom } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { Icon } from '../../components/Icon';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';
import { SliderModal } from '@components/SliderModal';

export const SliderPage = () => {
  const navigate = useNavigate();

  const { state } = useLocation();
  const onClose = () => {
    if (state?.isOpen) {
      navigate(-1, { state: { ...state, isOpen: true } });
    } else {
      navigate(-1);
    }
  };

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return <SliderModal open onClose={onClose} loop={state?.loop} images={state?.images} />;
};
