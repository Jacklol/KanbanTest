import 'swiper/css';
import 'swiper/css/pagination';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Pagination } from 'swiper/modules';
import { SwiperSlide } from 'swiper/react';

import { Button, FooterSlider, TruncatedText } from '../../components';
import { px } from '../../constants/Px';
import { BackButton } from '../shared';
import { SubscriptionCard } from './components/subscription-card';
import { SubscriptionCardInfo } from './components/subscription-card-info';
import { subscriptionsPaymentTypes } from './constants/subscriptions';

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
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);
  const { pathname } = useLocation();
  const [isOpened, setIsOpened] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const onRealIndexChange = index => {
    setActiveIndex(index);
  };

  const scrollToElement = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpened(true);
  };

  const activeSubscription = useMemo(() => mockSubscriptions[activeIndex], [activeIndex]);

  const handleSubscribe = () => {
    console.log('$$$ subscribe');
  };

  return (
    <div className="global-container">
      <BackButton onClick={() => window.history.back()} />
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
        style={{ paddingBottom: px(30) }}
        slidesPerView="auto"
        centeredSlides
        gap={30}
        pagination={{
          clickable: true,
        }}
        onRealIndexChange={onRealIndexChange}
        modules={[Pagination]}
      >
        {mockSubscriptions.map((item, index) => (
          <SwiperSlide key={item.id} style={{ width: '80%' }}>
            <SubscriptionCard
              onClick={() => {
                scrollToElement();
                onRealIndexChange(index);
              }}
              {...item}
            />
          </SwiperSlide>
        ))}
      </FooterSlider>
      <SubscriptionCardInfo
        setIsOpened={setIsOpened}
        isOpened={isOpened}
        scrollRef={scrollRef}
        activeIndex={activeIndex}
        {...activeSubscription}
      />
      <div style={{ padding: `${px(15)} ${px(15)}` }}>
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
          {activeSubscription.paymentType === subscriptionsPaymentTypes.money
            ? 'Оплатить'
            : 'Подтвердить'}
        </Button>
      </div>
    </div>
  );
};

export default SubscriptionsPage;
