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


export const Footer = () => {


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

  return (
    <footer>
      <div className='footer__content'>
        <div className='footer__follow-us'>
          <h2>Подпишитесь на нас</h2>
          <div className='footer__follow-us-links'>
            {footerNetworkIcons.map((item)=>(
              <a href={item.href} target='_blank' rel='noreferrer'>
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
           <FooterSlider slides={footerCardsSliderIcons} slidesPerView={3} gap={15}/>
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
          <a href='/privacy'>Privacy</a>
          <a href='/'>Cookies</a>
          <a href='/'>Terms and conditions</a>
          <a href='/'>RSS News</a>
          <a href='/'>of Use</a>
          <a href='/'>Rss Products</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
