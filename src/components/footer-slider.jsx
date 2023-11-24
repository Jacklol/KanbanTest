import React from 'react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Icon } from './Icon';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';

export const FooterSlider = () => {

  return (

        <Swiper
          className='swiper-wrapper  '
          slidesPerView={3}
          spaceBetween={15}
        >
          <SwiperSlide className='swiper-slide '>
            <div className='footer__payment-methods-images-img jcb'>
              <Icon
                type={TypesIcon.JCB}
                width={px(56.613)}
                height={px(45.695)}
                viewBox={'0 0 56.613 45.695'}
              />
            </div>
          </SwiperSlide>

          <SwiperSlide className='swiper-slide '>
            <div className='footer__payment-methods-images-img visa'>
              <Icon
                type={TypesIcon.VISA}
                width={px(52.455 )}
                height={px(16.843)}
                viewBox={'0 0 52.455 16.843'}
              />
            </div>
          </SwiperSlide>

          <SwiperSlide className='swiper-slide '>
            <div className='footer__payment-methods-images-img mastercard'>
              <Icon
                type={TypesIcon.MASTERCARD}
                width={px(68.485 )}
                height={px(48.525)}
                viewBox={'0 0 68.485 48.525'}
              />
            </div>
          </SwiperSlide>

          <SwiperSlide className='swiper-slide '>
            <div className='footer__payment-methods-images-img mir'>
              <Icon
                type={TypesIcon.MIRFOOTER}
                width={px(60 )}
                height={px(60)}
                viewBox={'252.448 288.608 776.384 219.776'}
              />
            </div>
          </SwiperSlide>

          <SwiperSlide className='swiper-slide '>
            <div className='footer__payment-methods-images-img paypal'>
              <Icon
                type={TypesIcon.PAYPAL}
                width={px(60 )}
                height={px(60)}
                viewBox={'0 -140 780 780'}
              />
            </div>
          </SwiperSlide>

        </Swiper>


  );
};