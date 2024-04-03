import 'swiper/css';
import 'swiper/css/pagination';

import React, { useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pagination } from 'swiper/modules';
import { SwiperSlide } from 'swiper/react';

import { Button, FooterSlider, TruncatedText } from '../../components';
import { px } from '../../constants/Px';
import { BackButton } from '../shared';
import { SubscriptionCard } from './components/subscription-card';
import { SubscriptionCardInfo } from './components/subscription-card-info';
import { subscriptionsPaymentTypes } from './constants/subscriptions';

const arr = [1, 2];

const mockSubscriptions = [
  {
    id: 1,
    isActive: true,
    paymentType: subscriptionsPaymentTypes.percent,
    status: '20%',
    name: 'Подключение',
    cooperation: 'Классика',
  },
  {
    id: 2,
    isActive: false,
    paymentType: subscriptionsPaymentTypes.money,
    status: '9000',
    name: 'Подключение',
    cooperation: '1 месяц',
  },
  {
    id: 2,
    isActive: false,
    paymentType: subscriptionsPaymentTypes.money,
    status: '9000',
    name: 'Подключение',
    cooperation: '1 месяц',
  },
];

export const SubscriptionsPage = () => {
  const navigate = useNavigate();
  const activeIndex = useRef(0);
  const onRealIndexChange = index => {
    activeIndex.current = index;
    console.log('$$$ element', index);
  };

  const activeSubscription = useMemo(() => mockSubscriptions[activeIndex.current], []);

  console.log('$$$ activeSubscription', activeSubscription);

  const handleSubscribe = () => {
    console.log('$$$ subscribe');
  };
  return (
    <div className="global-container">
      <BackButton onClick={() => navigate('/user-object')} />
      <p
        style={{
          fontSize: px(32),
          lineHeight: px(32),
          paddingTop: px(26),
          paddingBottom: px(5),
        }}
        className="text-center font-light"
      >
        Подписки
        <br /> и возможности
      </p>
      <TruncatedText
        data={{
          textBefore: 'Виртуальные карты лояльности для постоянных гостей. Является...',
          textAfter:
            'Виртуальные карты лояльности для постоянных гостей. Является Виртуальные карты лояльности для постоянных гостей. Является Виртуальные карты лояльности для постоянных гостей. Является',
          lines: 2,
        }}
        style={{
          paddingLeft: px(27),
          paddingRight: px(27),
          marginBottom: px(16),
        }}
      />

      <FooterSlider
        slidesPerView="auto"
        centeredSlides
        gap={30}
        pagination={{
          clickable: true,
        }}
        onRealIndexChange={onRealIndexChange}
        modules={[Pagination]}
      >
        {mockSubscriptions.map(item => (
          <SwiperSlide key={item.id} style={{ width: '80%' }}>
            <SubscriptionCard {...item} />
          </SwiperSlide>
        ))}
      </FooterSlider>
      <SubscriptionCardInfo activeIndex={activeIndex} {...activeSubscription} />
      <div style={{ padding: `${px(0)} ${px(15)}` }}>
        <Button
          onClick={handleSubscribe}
          className="w-full"
          height={60}
          borderRadius={0}
          marginTop={20}
          marginBottom={20}
          bgColor="#0A84FE"
          color="#ffffff"
          disabled={activeSubscription.isActive}
        >
          Оплатить
        </Button>
      </div>
    </div>
  );
};

export default SubscriptionsPage;
