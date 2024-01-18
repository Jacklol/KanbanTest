import React from 'react';
import { useNavigate } from 'react-router';
// eslint-disable-next-line import/no-unresolved
import { SwiperSlide } from 'swiper/react';

import { FooterSlider, HeaderColorBack } from '../../components';
import { FooterDropdown } from '../../components/footer-dropdown';
import { LoyalCard } from '../../components/loyal-card';
import { cardTypesPageCardData, cardTypesPageLabels } from '../../constants/Component';
import { px } from '../../constants/Px';

export const CardsTypesPage = () => {
  const navigate = useNavigate();
  const handleNavigateBack = () => {
    navigate(-1);
  };

  return (
    <div className="global-container ">
      <HeaderColorBack onClick={handleNavigateBack} />
      <main>
        <p
          style={{
            fontSize: px(32),
            lineHeight: px(32),
            marginTop: px(20),
          }}
          className="text-center font-light"
        >
          Виды карт
          <br /> и привилегии
        </p>

        <p
          className="text-center font-normal"
          style={{
            fontSize: px(15),
            lineHeight: px(20),
          }}
        >
          Виртуальные карты лояльности для постоянных гостей. Является ... <u>далее</u>
        </p>

        <div
          className="w-full"
          style={{
            padding: `${px(16)} ${px(15)} ${px(0)} ${px(15)}`,
          }}
        >
          <FooterSlider slidesPerView={2} gap={20} cards pagination>
            {cardTypesPageCardData.map(item => (
              <SwiperSlide key={item?.id} className="swiper-slide">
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
          className=" footer__dropdowns "
          style={{
            background: 'white',
          }}
        >
          {cardTypesPageLabels.map(item => (
            <FooterDropdown
              key={item?.id}
              label={item.label}
              isDropdownIcon={item.isDropdownIcon}
              color="#000"
              value={item.value}
              options={item.option}
              optionsColorBlack
              labelFontSize={item.labelFontSize || 15}
              labelLineHeight={item.labelLineHeight || 20}
              fill="black"
              paddingTop={item.paddingTop || 24}
              paddingBottom={item.paddingBottom || 26}
              borderBottom
              borderTop={false}
              fontSize={15}
              lineHeight={20}
            />
          ))}
        </div>
        <p
          className="text-center font-normal text-[#0a84fe]"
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
