import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';
// eslint-disable-next-line import/no-unresolved
import { SwiperSlide } from 'swiper/react';

import { deleteCard, getCards } from '../../actions/card';
import { getEvent } from '../../api/event';
import landRover from '../../assets/images/land-rover-card.png';
import {
  Button,
  CardInformation,
  FooterSlider,
  HeaderColorBack,
  RoundedButton,
  SearchCard,
  TruncatedText,
} from '../../components';
import { FooterDropdown } from '../../components/footer-dropdown';
import { Icon } from '../../components/Icon';
import { LoyalCard } from '../../components/loyal-card';
import { titles } from '../../constants/Component/cards-types';
import { px } from '../../constants/Px';
import { CircleButton } from '../../new-architecture/shared';
import { authActiveIdSelector } from '../../selectors/auth';
import { cardsSelector, cardsSliderSelector } from '../../selectors/card';
import { TypesIcon } from '../../types/TypesIcon';

export const CardsTypesPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const activeId = useSelector(authActiveIdSelector);
  const cards = useSelector(cardsSelector);
  const slider = useSelector(cardsSliderSelector);
  console.log(slider);
  const [show, setShow] = useState(false);
  const [cardId, setCardId] = useState();
  const [activeIndex, setActiveIndex] = useState(0);
  const [openDropdownIds, setOpenDropdownIds] = useState([]);
  console.log(cards);
  const [searchValue, setSearchValue] = useState({
    cardId: '',
    profileId: '',
  });
  console.log('searchValue?', searchValue);

  const onChangeValues = value => {
    setSearchValue(value);
  };

  const handleNavigate = path => {
    navigate(path, { state: { cardId } });
  };

  const onRealIndexChange = element => {
    setActiveIndex(element);
  };

  const onClose = () => {
    setShow(false);
  };

  const onOpen = () => {
    setShow(true);
  };

  const handleComponentClick = id => {
    if (openDropdownIds.includes(id)) {
      setOpenDropdownIds(openDropdownIds.filter(item => item !== id));
    } else {
      setOpenDropdownIds([...openDropdownIds, id]);
    }
  };

  const onClickButtonDelete = async () => {
    await dispatch(deleteCard({ cardId: cards?.[activeIndex]?.id }));
    await dispatch(getCards({ eventId: activeId }));
  };

  useEffect(() => {
    if (activeId) {
      dispatch(getCards({ eventId: activeId }));
    }
  }, [activeId]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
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
          <TruncatedText
            data={{
              textBefore: 'Виртуальные карты лояльности для постоянных гостей. Является...',
              textAfter:
                'Виртуальные карты лояльности для постоянных гостей. Является Виртуальные карты лояльности для постоянных гостей. Является Виртуальные карты лояльности для постоянных гостей. Является ... ',
              lines: 2,
            }}
            style={{
              paddingLeft: px(27),
              paddingRight: px(27),
            }}
          />
          {cards?.length ? (
            <>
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
                            cardNumber: item?.cardDate,
                            ownerName: 'Имя владельца',
                            cardType: item?.name,
                            percent: item?.percent,
                            bgImg: item?.imageUrl,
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
                className=" footer__dropdowns "
                style={{
                  background: 'white',
                }}
              >
                <CardInformation
                  key={activeIndex}
                  data={[
                    {
                      id: 1,
                      title: { label: 'Имя карты', fontSize: 15 },
                      value: cards?.[activeIndex]?.name,
                    },
                    {
                      id: 2,
                      title: { label: 'Статус карты', fontSize: 15 },
                      value: `${cards?.[activeIndex]?.cardDiscount} %`,
                    },
                    {
                      id: 3,
                      title: { label: 'Срок действия', fontSize: 15 },
                      value: cards?.[activeIndex]?.activeDate,
                    },
                    {
                      id: 4,
                      title: { label: 'Условия получения', fontSize: 15 },
                      value: cards?.[activeIndex]?.receiptConditions,
                    },
                  ]}
                />
                {['generalInformation', 'applicationScope', 'agreement', 'useTerms'].map(item => (
                  <FooterDropdown
                    handleComponentClick={() => handleComponentClick(item)}
                    key={item}
                    paddingTop={openDropdownIds.includes(item) ? 22 : 26}
                    labelFontSize={openDropdownIds.includes(item) ? 20 : 15}
                    labelLineHeight={openDropdownIds.includes(item) ? 26 : 20}
                    footerIcon
                    label={titles?.[item]}
                    color="#000"
                    optionsColorBlack
                    fill="black"
                    isBorderOpacity
                  >
                    <div
                      className="font-normal"
                      style={{
                        fontSize: px(15),
                        lineHeight: px(20),
                      }}
                    >
                      {cards?.[activeIndex]?.[item]}
                    </div>
                  </FooterDropdown>
                ))}
              </div>
              <div style={{ paddingLeft: px(15), paddingRight: px(15) }}>
                <Button
                  onClick={onClickButtonDelete}
                  className="w-full"
                  height={60}
                  borderRadius={0}
                  marginTop={20}
                  marginBottom={20}
                  bgColor="#FA0303"
                  color="#ffffff"
                >
                  Удалить карту
                </Button>
              </div>
              <SearchCard
                title="Клубные карты"
                isOpen={show}
                onClose={onClose}
                buttonTitle="Найти"
                onChangeValues={onChangeValues}
                values={searchValue}
              />
            </>
          ) : (
            <div
              style={{
                paddingTop: px(20),
              }}
            >
              <p
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
                className="text-center font-normal opacity-50"
              >
                Карты не найдены
              </p>
            </div>
          )}
          <div className="bottom_overlay-buttons">
            <div
              style={{
                gap: px(10),
              }}
              className="flex"
            >
              <CircleButton
                onClick={() => navigate(`/add-loyal-card`)}
                icon={{
                  type: TypesIcon.PLUSBIG,
                  viewBox: '0 0 24.846 24.847',
                  width: px(24.846),
                  height: px(24.847),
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
              <CircleButton
                onClick={() =>
                  navigate(`/present-card`, { state: { cardId: cards?.[activeIndex]?.id } })
                }
                icon={{
                  type: TypesIcon.SURPRISE,
                  viewBox: '0 0 23.072 22.972',
                  width: px(23.072),
                  height: px(22.972),
                }}
                className="text-[#0A84FE]"
              />
              <CircleButton
                onClick={() => navigate(`/club-cards`)}
                icon={{
                  type: TypesIcon.LIST,
                  viewBox: '0 0 23.113 16.403',
                  width: px(23.113),
                  height: px(16.403),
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
