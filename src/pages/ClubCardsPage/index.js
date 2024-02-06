import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
// eslint-disable-next-line import/no-unresolved
import { SwiperSlide } from 'swiper/react';

import { getCards, sendCards } from '../../actions/card';
import landRover from '../../assets/images/land-rover-card.png';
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
import { addLeadingZeros, stadartDate } from '../../constants/Function';
import { px } from '../../constants/Px';
import { CircleButton } from '../../new-architecture/shared';
import { SortModal } from '../../new-architecture/user-profile/offers/components/fishing-menu/components';
import { sortOptions } from '../../new-architecture/user-profile/offers/constants/sort-options';
import { authActiveIdSelector } from '../../selectors/auth';
import { cardsSelector, cardsSliderSelector } from '../../selectors/card';
import { TypesIcon } from '../../types/TypesIcon';
import { getEvent } from '../../api/event';

export const ClubCardsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const activeId = useSelector(authActiveIdSelector);
  const slider = useSelector(cardsSliderSelector);
  const cards = useSelector(cardsSelector);

  const [showAlert, setShowAlert] = useState(false);
  const [showSortModal, setShowSortModal] = useState(false);
  const [sortOption, setSortOption] = useState(sortOptions[0]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [show, setShow] = useState(false);
  const [searchValue, setSearchValue] = useState({
    cardId: '',
    profileId: '',
  });
  const [activeCardId, setActiveCardId] = useState();
  console.log('activeCardId', activeCardId);

  const onRealIndexChange = element => {
    setActiveIndex(element);
  };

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

  useEffect(() => {
    if (activeId) {
      dispatch(getCards({ eventId: activeId }));
    }
  }, [activeId]);
  const [event, setEvent] = useState([]);
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const eventData = await getEvent({ id: activeId });
        setEvent(eventData.data);
      } catch (error) {
        console.error('Error fetching event:', error);
      }
    };
    fetchEvent();
  }, [activeId]);
  console.log(slider);
  return (
    <div className="global-container ">
      <HeaderColorBack onClick={handleNavigateBack} />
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
            <FooterSlider
              slidesPerView={1}
              gap={20}
              cards
              pagination
              onRealIndexChange={onRealIndexChange}
            >
              {slider?.map(item => (
                <SwiperSlide key={item?.id} className="swiper-slide">
                  <div className="flex w-full justify-center ">
                    <LoyalCard
                      color="#fff"
                      data={{
                        bgImg: item?.imageUrl,
                        cardNumber: item?.cardDate,
                        ownerName: 'Имя владельца',
                        cardType: item?.name,
                        percent: item?.percent,
                        logo: {
                          logoSrc: event?.EventAttachment?.filter(
                            attachment => attachment.type === 'LOGO',
                          )[0]?.imageUrl,
                          showLogo: item?.showLogo,
                        },
                      }}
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
            {cards?.[activeIndex]?.ClubCardHolders.map(item => (
              <LoyaltyCard
                key={item?.custmId}
                name={item.profile?.name}
                location={`${item?.profile?.town}, ${item?.profile?.country}`}
                id={addLeadingZeros(item?.profileId?.toString())}
                type="Classic"
                startDate={stadartDate(item.createdAt)}
                endDate={stadartDate(item.openUntill)}
                cardNumber={addLeadingZeros(item?.custmId.toString())}
                onChangeCardId={() => onChangeCardId(addLeadingZeros(item?.custmId?.toString()))}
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
              <CircleButton
                onClick={() => setShowSortModal(true)}
                icon={{
                  type: TypesIcon.SORT,
                  viewBox: '0 0 25 23.607',
                  width: px(25),
                  height: px(23.607),
                }}
                className="text-[#0A84FE]"
              />
              <CircleButton
                onClick={onOpenAlert}
                icon={{
                  type: TypesIcon.CARDBACK,
                  viewBox: '0 0 30.477 26.632',
                  width: px(30.477),
                  height: px(26.632),
                }}
                className="text-[#0A84FE]"
              />
              <CircleButton
                onClick={() => {}}
                icon={{
                  type: TypesIcon.ERASER,
                  viewBox: '0 0 29.516 23.866',
                  width: px(29.516),
                  height: px(23.866),
                }}
                className="text-[#0A84FE]"
              />
              <CircleButton
                onClick={onOpen}
                icon={{
                  type: TypesIcon.SEARCH,
                  viewBox: '0 0 22.357 22.357',
                  width: px(22.357),
                  height: px(22.357),
                }}
                className="text-[#0A84FE]"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
