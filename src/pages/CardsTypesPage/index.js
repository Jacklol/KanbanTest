import { FooterSlider } from '../../components';
import FooterDropdown from '../../components/footer-dropdown';
import React from 'react';
import { px } from '../../constants/Px';
import LoyalCard from '../../components/loyal-card';
import { Icon } from '../../components/Icon';
import { TypesIcon } from '../../types/TypesIcon';
import { useNavigate } from 'react-router';
import { cardTypesPageCardData, cardTypesPageLabels } from '../../constants/Component';

export const CardsTypesPage = () => {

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
          Виды карт
          <br /> и привилегии
        </p>

        <p
          className='font-normal text-center'
          style={{
            fontSize: px(15),
            lineHeight: px(20),
          }}
        >
          Виртуальные карты лояльности для постоянных гостей. Является ... <u>далее</u>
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
          className=' footer__dropdowns '
          style={{
            background: 'white',
          }}
        >
          {cardTypesPageLabels.map((item) => (
            <FooterDropdown
              label={item.label}
              isDropdownIcon={item.isDropdownIcon}
              color={'#000'}
              value={item.value}
              options={item.option}
              optionsColorBlack
              labelFontSize={item.labelFontSize || 15}
              labelLineHeight={item.labelLineHeight || 20}
              fill={'black'}
              paddingTop={item.paddingTop || 24}
              paddingBottom={item.paddingBottom || 26}
              borderBottom={ true}
              borderTop={ false}
              fontSize={15}
              lineHeight={20}
            />
          ))}
        </div>
        <p
          className='text-[#0a84fe] text-center font-normal'
          style={{
            fontSize: px(15),
            lineHeight: px(20),
            paddingTop: px(20),
            paddingBottom: px(24),
          }}
        >
          Редактировать карту
        </p>
      </main>
    </div>
  );
};
