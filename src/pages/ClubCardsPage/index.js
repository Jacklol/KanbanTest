import { FooterSlider, Main } from '../../components';
import { LoyaltyCard } from '../../components/loyalty-card';
import { cardTypesPageCardData, clubCards } from '../../constants/Component';
import { px } from '../../constants/Px';
import LoyalCard from '../../components/loyal-card';
import React from 'react';
import { Icon } from '../../components/Icon';
import { TypesIcon } from '../../types/TypesIcon';
import { useNavigate } from 'react-router';

export const ClubCardsPage = () => {
  const navigate = useNavigate();
  const handleNavigateBack = () => {
    navigate(-1);
  };
  return (
    <div className='global-container '>
      <div
        className='w-full flex flex-column justify-center '
        style={{
          height: px(60),
          paddingLeft: px(15),
        }}
      >
        <Icon
          type={TypesIcon.COLORBACK}
          viewBox='0 0 11.6 19.76'
          width={px(11.6)}
          height={px(19.76)}
          onClick={handleNavigateBack}
        />
      </div>
      <main>
        <p
          style={{
            fontSize: px(32),
            lineHeight: px(32),
            marginTop: px(20),
          }}
          className='font-light text-center'
        >
          Карты <br/> клубные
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
          <FooterSlider
            loop
            slidesPerView={2}
            gap={20}
            cards
            pagination
            slides={cardTypesPageCardData.map((item) => (
              <LoyalCard
                color={item.textColor}
                bgColor={item.bgColor}
                bgImg={item.bgImg}
                cardNumber={item.cardNumber}
                ownerName={item.ownerName}
                cardType={item.cardType}
                percent={item.percent}
              />
            ))}
          />
        </div>


      <div
        style={{
          gap: px(10),
          marginTop:px(20),
          paddingRight:px(15),
          paddingLeft:px(15),
          paddingBottom:px(19)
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
