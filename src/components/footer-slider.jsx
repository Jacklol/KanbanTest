import React from 'react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Visa from '../assets/svgs/visa';
import Mastercard from '../assets/svgs/mastercard';
import JCB from '../assets/svgs/jcb';
import Mir from '../assets/svgs/mir';
import { Paypal } from '../assets/svgs/paypal';
import { Swiper, SwiperSlide } from 'swiper/react';

export const FooterSlider = () => {

  return (

        <Swiper
          className='swiper-wrapper  '
          slidesPerView={3}
          spaceBetween={15}
        >
          <SwiperSlide className='swiper-slide '>
            <div className='footer__payment-methods-images-img jcb'>
              <JCB />
            </div>
          </SwiperSlide>

          <SwiperSlide className='swiper-slide '>
            <div className='footer__payment-methods-images-img visa'>
              <Visa />
            </div>
          </SwiperSlide>

          <SwiperSlide className='swiper-slide '>
            <div className='footer__payment-methods-images-img mastercard'>
              <Mastercard />
            </div>
          </SwiperSlide>

          <SwiperSlide className='swiper-slide '>
            <div className='footer__payment-methods-images-img mir'>
              <Mir />
            </div>
          </SwiperSlide>

          <SwiperSlide className='swiper-slide '>
            <div className='footer__payment-methods-images-img paypal'>
              <Paypal />
            </div>
          </SwiperSlide>
        </Swiper>


  );
};