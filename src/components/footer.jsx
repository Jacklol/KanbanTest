import React, { useEffect, useRef } from 'react';
import { TelegramSvg } from '../assets/svgs/telegram';
import { VkontakteSvg } from '../assets/svgs/vkontakte';
import YoutubeSvg from '../assets/svgs/youtube';
import FooterDropdown from './footer-dropdown';
import { FooterProtection } from '../assets/svgs/footer-protection';
import { JCB } from '../assets/svgs/jcb';
import Visa from '../assets/svgs/visa';
import Mastercard from '../assets/svgs/mastercard';
import { Paypal } from '../assets/svgs/paypal';
import Mir from '../assets/svgs/mir';
import { TypesIcon } from '../types/TypesIcon';
import { px } from '../constants/Px';
import { Icon } from './Icon';

export const Footer = () => {
  const projectXOptions = [
    { id: 1, value: 'option1', label: 'Option 1', link: 'link' },
    { id: 2, value: 'option2', label: 'Option 2', link: 'link' },
    { id: 3, value: 'option3', label: 'Option 3', link: 'link' },
  ];
  const advertOptions = [
    {
      value: 'Скачать MEDIA KIT',
      label: 'Скачать MEDIA KIT',
      link: 'link',
    },
    {
      value: 'Разместить рекламу',
      label: 'Разместить рекламу',
      link: 'link',
    },
  ];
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
  const networkIcons=[
    {id:1, type:TypesIcon.TELEGRAMWITHOUTBG,width:px(31.15),height:px(24),viewBox:'0 0 31.154 24', href:'https:/t.me'},
    {id:2, type:TypesIcon.VKONTAKTE,width:px(40.22),height:px(22.97),viewBox:'0 0 40.222 22.97', href:'https:/t.me'},
    {id:3, type:TypesIcon.YOUTUBE,width:px(22.05),height:px(23.99),viewBox:'0 0 22.05 23.993', href:'https:/t.me'},
  ]
  return (
    <footer>
      <div className='footer__content'>
        <div className='footer__follow-us'>
          <h2>Подпишитесь на нас</h2>
          <div className='footer__follow-us-links'>
            {networkIcons.map((item)=>(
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
          <FooterDropdown label='Проект X' options={projectXOptions} />
          <FooterDropdown label='Реклама' options={advertOptions} />
          <FooterDropdown label='Чат. Обращения' options={projectXOptions} />
        </div>
        <div className='footer__payment-methods'>
          <div className='footer__payment-methods-protection'>
            <FooterProtection />
            <p>Безопасные покупки</p>
          </div>
          <div className='footer__payment-methods-images' ref={paymentMethodsRef}>
            <div className='footer__payment-methods-images-img jcb'>
              <JCB />
            </div>
            <div className='footer__payment-methods-images-img visa'>
              <Visa />
            </div>
            <div className='footer__payment-methods-images-img mastercard'>
              <Mastercard />
            </div>
            <div className='footer__payment-methods-images-img mir'>
              <Mir />
            </div>
            <div className='footer__payment-methods-images-img paypal'>
              <Paypal />
            </div>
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
