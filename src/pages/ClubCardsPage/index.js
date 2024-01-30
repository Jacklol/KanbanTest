import React, { useCallback, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
// eslint-disable-next-line import/no-unresolved
import { SwiperSlide } from 'swiper/react';

import { sendCards } from '../../actions/card';
import {
  CustomAlert,
  FooterSlider,
  HeaderColorBack,
  RoundedButton,
  SearchCard,
} from '../../components';
import { Icon } from '../../components/Icon';
import { LoyalCard } from '../../components/loyal-card';
import { LoyaltyCard } from '../../components/loyalty-card';
import { cardTypesPageCardData, clubCards } from '../../constants/Component';
import { px } from '../../constants/Px';
import { SortModal } from '../../new-architecture/user-profile/offers/components/fishing-menu/components';
import { sortOptions } from '../../new-architecture/user-profile/offers/constants/sort-options';
import { authActiveIdSelector } from '../../selectors/auth';
import { TypesIcon } from '../../types/TypesIcon';

export const ClubCardsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const activeId = useSelector(authActiveIdSelector);

  const [showAlert, setShowAlert] = useState(false);
  const [showSortModal, setShowSortModal] = useState(false);
  const [sortOption, setSortOption] = useState(sortOptions[0]);
  const [show, setShow] = useState(false);
  const [searchValue, setSearchValue] = useState({
    cardId: '',
    profileId: '',
  });

  const [activeCardId, setActiveCardId] = useState();
  console.log('activeCardId?', activeCardId);
  const onChangeCardId = value => {
    setActiveCardId(value);
  };

  const onChangeValues = value => {
    setSearchValue(value);
  };

  const handleNavigateBack = () => {
    navigate(-1);
  };

  const onClose = () => {
    setShow(false);
  };

  const handleNavigateSort = () => {
    navigate('/sort');
  };

  const onOpenAlert = () => {
    setShowAlert(true);
  };

  const onCloseAlert = () => {
    setShowAlert(false);
  };

  const onOpen = () => {
    setShow(true);
  };

  // const sortedSectors = useMemo(
  //   () => sectors?.sort(sortOption?.cb),
  //   [sortOption, selectedLocation],
  // );

  const onClickButtonSubmit = useCallback(() => {
    setShowAlert(false);
    if (activeId) {
      dispatch(sendCards({ objectId: activeId }));
    }
  }, [dispatch, activeId]);

  return (
    <div className="global-container ">
      <HeaderColorBack onClick={handleNavigateBack} />
      <main>
        <p
          style={{
            fontSize: px(32),
            lineHeight: px(32),
            paddingTop: px(26),
            paddingBottom: px(5),
          }}
          className="text-center font-light"
        >
          Карты <br /> клубные
        </p>

        <p
          className="text-center font-normal"
          style={{
            fontSize: px(15),
            lineHeight: px(20),
          }}
        >
          Виртуальные карты лояльности для постоянных гостей.
        </p>

        <div
          className="w-full"
          style={{
            padding: `${px(16)} ${px(15)} ${px(0)} ${px(15)}`,
          }}
        >
          <FooterSlider slidesPerView={2} gap={20} pagination>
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
          style={{
            gap: px(10),
            marginTop: px(20),
            paddingRight: px(15),
            paddingLeft: px(15),
            paddingBottom: px(19),
          }}
          className="flex flex-col"
        >
          {clubCards.map(item => (
            <LoyaltyCard
              key={item?.id}
              name={item.name}
              location={item.location}
              id={item.id}
              type={item.type}
              startDate={item.startDate}
              endDate={item.endDate}
              cardNumber={item.cardNumber}
              onChangeCardId={() => onChangeCardId(item?.id)}
              activeCardId={activeCardId}
            />
          ))}
        </div>
        {showAlert && (
          <CustomAlert
            onClickButtonSubmit={onClickButtonSubmit}
            onClickButtonClose={onCloseAlert}
            title="Отправить на почту список Клубных Карт"
            buttonLeftText="Нет"
            buttonRightText="Да"
          />
        )}

        <SortModal
          show={showSortModal}
          onClose={() => setShowSortModal(false)}
          options={sortOptions}
          onChange={option => {
            setSortOption(option);
            setShowSortModal(false);
          }}
        />
        <SearchCard
          title="Клубные карты"
          isOpen={show}
          onClose={onClose}
          buttonTitle="Найти"
          onChangeValues={onChangeValues}
          values={searchValue}
        />
        <div className="bottom_overlay-buttons">
          <div
            style={{
              gap: px(10),
            }}
            className="flex"
          >
            <RoundedButton bgShadow>
              <Icon
                onClick={() => setShowSortModal(true)}
                type={TypesIcon.SORT}
                viewBox="0 0 25 23.607"
                width={px(25)}
                height={px(23.607)}
              />
            </RoundedButton>
            <RoundedButton bgShadow bgColor="#39CA1C">
              <Icon
                onClick={onOpenAlert}
                type={TypesIcon.CARDBACK}
                viewBox="0 0 30.477 26.632"
                width={px(30.477)}
                height={px(26.632)}
              />
            </RoundedButton>

            <RoundedButton bgShadow>
              <Icon
                onClick={() => {}}
                type={TypesIcon.ERASER}
                viewBox="0 0 29.516 23.866"
                width={px(29.516)}
                height={px(23.866)}
              />
            </RoundedButton>

            <RoundedButton bgShadow>
              <Icon
                onClick={onOpen}
                type={TypesIcon.SEARCH}
                viewBox="0 0 22.357 22.357"
                width={px(22.357)}
                height={px(22.357)}
                fill="#0a84fe"
              />
            </RoundedButton>
          </div>
        </div>
      </main>
    </div>
  );
};
