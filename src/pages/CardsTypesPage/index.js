import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
// eslint-disable-next-line import/no-unresolved
import { SwiperSlide } from 'swiper/react';

import { getCards } from '../../actions/card';
import {
  CardInformation,
  FooterSlider,
  HeaderColorBack,
  RoundedButton,
  SearchCard,
} from '../../components';
import { FooterDropdown } from '../../components/footer-dropdown';
import { Icon } from '../../components/Icon';
import { LoyalCard } from '../../components/loyal-card';
import { cardTypesPageCardData, cardTypesPageLabels } from '../../constants/Component';
import { px } from '../../constants/Px';
import { authActiveIdSelector } from '../../selectors/auth';
import { TypesIcon } from '../../types/TypesIcon';

export const CardsTypesPage = () => {
  const dispatch = useDispatch();
  const activeId = useSelector(authActiveIdSelector);
  const cards = useSelector(authActiveIdSelector);
  const [show, setShow] = useState(false);

  const navigate = useNavigate();

  const handleNavigate = path => {
    navigate(path);
  };

  const onClose = () => {
    setShow(false);
  };

  const onOpen = () => {
    setShow(true);
  };
  const drumData = [
    {
      drumId: 1,
      title: 'Имя карты',
      value: 'Classic',
    },
    {
      drumId: 2,
      title: 'Статус карты',
      value: '10%',
    },
    {
      drumId: 3,
      title: 'Срок действия',
      value: '03/23',
    },
    {
      drumId: 4,
      title: 'Условия получения',
      value: '5000',
    },
  ];

  useEffect(() => {
    if (activeId) {
      dispatch(getCards({ objectId: activeId }));
    }
  }, [activeId]);

  return (
    <div className="global-container">
      <HeaderColorBack onClick={() => handleNavigate(-1)} />
      <main>
        <div style={{ paddingBottom: px(80) }}>
          <p
            style={{
              fontSize: px(32),
              lineHeight: px(32),
              paddingTop: px(26),
              paddingBottom: px(5),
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
            <CardInformation data={drumData} />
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
                fontLabelSize={item.fontLabelSize || 15}
                labelLineHeight={item.labelLineHeight || 20}
                fill="black"
                paddingTop={item.paddingTop || 20}
                paddingBottom={item.paddingBottom || 22}
                borderBottom
                borderTop={false}
                fontSize={15}
                lineHeight={20}
              />
            ))}
          </div>

          <div
            className="text-center font-normal text-[#0a84fe]"
            style={{
              fontSize: px(15),
              lineHeight: px(20),
              paddingTop: px(20),
              paddingBottom: px(24),
            }}
          >
            Редактировать карту
          </div>
          <SearchCard title="Клубные карты" isOpen={show} onClose={onClose} buttonTitle="Найти" />
          <div className="bottom_overlay-buttons">
            <div
              style={{
                gap: px(10),
              }}
              className="flex"
            >
              <RoundedButton bgShadow>
                <Icon
                  onClick={() => navigate(`/add-loyal-card`)}
                  type={TypesIcon.PLUSBIG}
                  viewBox="0 0 24.846 24.847"
                  width={px(24.846)}
                  height={px(24.847)}
                />
              </RoundedButton>
              <RoundedButton bgShadow>
                <Icon
                  onClick={onOpen}
                  type={TypesIcon.SEARCH}
                  viewBox="0 0 22.357 22.357"
                  width={px(22.357)}
                  height={px(22.357)}
                />
              </RoundedButton>

              <RoundedButton bgShadow>
                <Icon
                  onClick={() => {}}
                  type={TypesIcon.SURPRISE}
                  viewBox="0 0 23.072 22.972"
                  width={px(23.072)}
                  height={px(22.972)}
                />
              </RoundedButton>

              <RoundedButton bgShadow>
                <Icon
                  onClick={() => navigate(`/club-cards`)}
                  type={TypesIcon.LIST}
                  viewBox="0 0 23.113 16.403"
                  width={px(23.113)}
                  height={px(16.403)}
                />
              </RoundedButton>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
