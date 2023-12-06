import React from 'react';
import { useNavigate } from 'react-router';
import { SwiperSlide } from 'swiper/react';
import { FooterSlider, HeaderColorBack } from '../../components';
import LoyalCard from '../../components/loyal-card';
import { LoyaltyCard } from '../../components/loyalty-card';
import { cardTypesPageCardData, clubCards } from '../../constants/Component';
import { px } from '../../constants/Px';

export const ClubCardsPage = () => {
  const navigate = useNavigate();
  const handleNavigateBack = () => {
    navigate(-1);
  };
  return (
    <div className='global-container '>
      <HeaderColorBack onClick={handleNavigateBack} />
      <main>
        <p
          style={{
            fontSize: px(32),
            lineHeight: px(32),
            marginTop: px(20),
          }}
          className='font-light text-center'
        >
          Карты <br /> клубные
        </p>

        <p
          className='font-normal text-center'
          style={{
            fontSize: px(15),
            lineHeight: px(20),
          }}
        >
          Виртуальные карты лояльности для постоянных гостей.
        </p>

        <div
          className='w-full'
          style={{
            padding: `${px(16)} ${px(15)} ${px(0)} ${px(15)}`,
          }}
        >
          <FooterSlider slidesPerView={2} gap={20} pagination>
            {cardTypesPageCardData.map((item) => (
              <SwiperSlide key={item?.id} className='swiper-slide'>
                <div
                  style={{
                    width: px(135),
                    height: px(100),
                  }}
                >
                  <LoyalCard
                    color={item?.textColor}
                    bgColor={item?.bgColor}
                    bgImg={item?.bgImg}
                    cardNumber={item?.cardNumber}
                    ownerName={item?.ownerName}
                    cardType={item?.cardType}
                    percent={item?.percent}
                  />
                </div>
              </SwiperSlide>
            ))}
          </FooterSlider>
        </div>

        <div
          style={{
            gap: px(10),
            marginTop: px(20),
            paddingRight: px(15),
            paddingLeft: px(15),
            paddingBottom: px(19),
          }}
          className='flex flex-col'
        >
          {clubCards.map((item, index) => (
            <LoyaltyCard
              key={index}
              name={item.name}
              location={item.location}
              id={item.id}
              type={item.type}
              startDate={item.startDate}
              endDate={item.endDate}
              cardNumber={item.cardNumber}
            />
          ))}
        </div>
      </main>
    </div>
  );
};
