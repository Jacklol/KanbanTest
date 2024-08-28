import { SliderModal } from '@components/SliderModal';
import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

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
