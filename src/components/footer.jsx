import React, { useEffect, useRef } from 'react';
import FooterDropdown from './footer-dropdown';
import { TypesIcon } from '../types/TypesIcon';
import { px } from '../constants/Px';
import { Icon } from './Icon';
import { FooterSlider } from './footer-slider';
import {
  footerAdvertOptions,
  footerCardsSliderIcons,
  footerNetworkIcons,
  footerProjectXOptions,
} from '../constants/Component';
import { Link, useLocation } from 'react-router-dom';
import { SwiperSlide } from 'swiper/react';

export const Footer = () => {
  const { pathname } = useLocation();

  const paymentMethodsRef = useRef(null);
  const handleScrollFooterPayments = (event) => {
    const delta = event.deltaY || event.detail || event.wheelDelta;
    if (delta !== 0) {
      const currentScrollLeft = paymentMethodsRef.current.scrollLeft;
      paymentMethodsRef.current.scrollLeft = currentScrollLeft + delta;
    }
  };
  useEffect(() => {
    const element = paymentMethodsRef.current;
    element.addEventListener('wheel', handleScrollFooterPayments);

    return () => {
      element.removeEventListener('wheel', handleScrollFooterPayments);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <footer>
      <div className='footer__content'>
        <div className='footer__follow-us'>
          <h2>Подпишитесь на нас</h2>
          <div className='footer__follow-us-links'>
            {footerNetworkIcons.map((item) => (
              <a href={item.href} target='_blank' rel='noreferrer' key={item.id}>
                <Icon
                  type={item.type}
                  width={item.width}
                  height={item.height}
                  viewBox={item.viewBox}
                />
              </a>
            ))}
          </div>
        </div>
        <div className='footer__dropdowns'>
          <FooterDropdown footerIcon label='Проект X' options={footerProjectXOptions} />
          <FooterDropdown footerIcon label='Реклама' options={footerAdvertOptions} />
          <FooterDropdown footerIcon label='Чат. Обращения' options={footerProjectXOptions} />
        </div>
        <div className='footer__payment-methods'>
          <div className='footer__payment-methods-protection'>
            <Icon
              type={TypesIcon.WHITELOCK}
              width={px(16.992)}
              height={px(22.656)}
              viewBox={'0 0 16.992 22.656'}
            />
            <p>Безопасные покупки</p>
          </div>
          <div className='footer__payment-methods-images' ref={paymentMethodsRef}>
            <FooterSlider slidesPerView={3} gap={15}>
              {footerCardsSliderIcons.map((item) => (
                <SwiperSlide key={item?.id} className='swiper-slide'>
                  <div className={`footer__payment-methods-images-img ${item?.className}`}>
                    <Icon
                      type={item?.type}
                      width={item?.width}
                      height={item?.height}
                      viewBox={item?.viewBox}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </FooterSlider>
          </div>
        </div>
        <div className='footer__copyright'>
          <p>
            <span>©2021 Бронируй и Играй.com</span>
            <span>- P.I.V.A It573838756</span>
            <span>Информационное агентство,</span>
            <span>© Все права защищены</span>
          </p>
        </div>
        <div className='footer__bottom-links'>
          <Link to='/privacy'>Privacy</Link>
          <Link href='/'>Cookies</Link>
          <Link href='/'>Terms and conditions</Link>
          <Link href='/'>RSS News</Link>
          <Link href='/'>of Use</Link>
          <Link href='/'>Rss Products</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
