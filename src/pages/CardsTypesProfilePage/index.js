import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
// eslint-disable-next-line import/no-unresolved
import { SwiperSlide } from 'swiper/react';

import { cardHolderMailSend, getCardHolderCards } from '../../api/card-holder';
import { restoreDeleteCardHolder } from '../../api/card-holder/delete-card-holder';
import {
  Button,
  CardInformation,
  CardTypeViewModal,
  CustomAlert,
  FooterSlider,
  HeaderColorBack,
} from '../../components';
import { FooterDropdown } from '../../components/footer-dropdown';
import { LoyalCard } from '../../components/loyal-card';
import { titles } from '../../constants/Component/cards-types';
import { px } from '../../constants/Px';
import { sortOptionsCards } from '../../new-architecture/constants/sort-options';
import { SortModal } from '../../new-architecture/object/components/object-offers-modal/components';
import { CircleButton } from '../../new-architecture/shared';
import { TypesIcon } from '../../types/TypesIcon';

export const CardsTypesProfilePage = () => {
  const navigate = useNavigate();
  const [sortOption, setSortOption] = useState(sortOptionsCards[0]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [openDropdownIds, setOpenDropdownIds] = useState([]);
  const [cards, setCards] = useState([]);
  const [sendModalOpen, setSendModalOpen] = useState(false);
  const [errorModalOpen, setErrorModalOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [showSortModal, setShowSortModal] = useState(false);
  const [showCardTypeView, setShowCardTypeView] = useState(false);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getCardHolderCards();
        setCards(response.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);
  const onClickButtonDelete = async cardId => {
    try {
      await restoreDeleteCardHolder({ cardId });
      const response = await getCardHolderCards();
      setCards(response.data || []);
    } catch (error) {
      console.error('Error deleting card:', error);
    }
  };

  const sortedCards = useMemo(() => {
    if (sortOption.id === 6) {
      return cards?.slice().sort(sortOption.cb);
    }
    return cards?.filter(card => card.deletedAt === null).sort(sortOption.cb);
  }, [cards, sortOption]);

  const onRealIndexChange = element => {
    setActiveIndex(element);
  };

  const handleSendMail = async () => {
    try {
      const response = await cardHolderMailSend();
      setSendModalOpen(false);
      setSuccessModalOpen(true);
    } catch (error) {
      console.error(error);
    }
  };

  const handleComponentClick = id => {
    if (openDropdownIds.includes(id)) {
      setOpenDropdownIds(openDropdownIds.filter(item => item !== id));
    } else {
      setOpenDropdownIds([...openDropdownIds, id]);
    }
  };
  const cardData = useMemo(
    () => [
      {
        id: 1,
        title: 'Имя карты',
        value: sortedCards?.[activeIndex]?.card?.name,
      },
      {
        id: 2,
        title: 'Статус карты',
        value: `${sortedCards?.[activeIndex]?.card?.cardDiscount || 0}%`,
      },
      {
        id: 3,
        title: 'Срок действия',
        value: `${sortedCards?.[activeIndex]?.card?.activeDate || 'Не указано'}`,
      },
      {
        id: 4,
        title: 'Условия получения',
        value: sortedCards?.[activeIndex]?.card?.receiptConditions,
      },
    ],
    [sortedCards],
    console.log(sortedCards),
  );
  const slider = useMemo(
    () =>
      sortedCards?.map(card => ({
        bgImg: card?.card?.image?.url,
        cardNumber: card?.id,
        ownerName: card?.profile?.name,
        cardType: card?.card?.cardType,
        cardDiscount: card?.card?.cardDiscount,
        displayLogo: card?.card?.displayLogo,
        logoSrc: card?.card?.event?.image,
      })),
    [sortedCards],
  );
  console.log(sortedCards);
  console.log('slider', slider);
  return (
    <div className="global-container">
      <HeaderColorBack onClick={() => navigate(-1)} />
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
          {sortedCards?.length > 0 ? (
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
                  sortedCards
                  pagination
                  onRealIndexChange={onRealIndexChange}
                >
                  {slider?.map(item => (
                    <SwiperSlide key={item?.cardNumber} className="swiper-slide">
                      <div className="flex w-full justify-center">
                        <LoyalCard
                          color="#fff"
                          data={{
                            bgImg: item?.bgImg,
                            cardNumber: item?.cardNumber,
                            ownerName: item?.ownerName,
                            cardType: item?.cardType,
                            percent: item?.cardDiscount,
                            logo: {
                              logoSrc: item?.logoSrc,
                              showLogo: item?.displayLogo,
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
                <CardInformation key={activeIndex} data={cardData} cardHolder />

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
                      {sortedCards?.[activeIndex]?.card?.[item]}
                    </div>
                  </FooterDropdown>
                ))}
                <FooterDropdown
                  handleComponentClick={() => handleComponentClick()}
                  key="info"
                  paddingTop={openDropdownIds.includes('info') ? 24 : 22}
                  labelFontSize={openDropdownIds.includes('info') ? 20 : 15}
                  labelLineHeight={openDropdownIds.includes('info') ? 26 : 20}
                  footerIcon
                  label="Обслуживание клиентов"
                  color="#000"
                  optionsColorBlack
                  fill="black"
                  isBorderOpacity
                >
                  <div>
                    <div className="flex flex-col items-start justify-start">
                      {sortedCards.map(item => (
                        <React.Fragment key={item?.id}>
                          {item.card?.event?.EventContact?.mainPhone && (
                            <p
                              style={{
                                fontSize: px(20),
                                lineHeight: px(26),
                              }}
                              className="font-normal text-[#0A84FE]"
                            >
                              {item?.card?.event?.EventContact?.mainPhone}
                            </p>
                          )}
                          {item.card?.event?.EventContact?.secondaryPhone && (
                            <p
                              style={{
                                fontSize: px(20),
                                lineHeight: px(26),
                              }}
                              className="font-normal text-[#0A84FE]"
                            >
                              {item?.card?.event?.EventContact?.secondaryPhone}
                            </p>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                    <p
                      style={{
                        fontSize: px(20),
                        lineHeight: px(26),
                      }}
                      className="font-normal"
                    >
                      {sortedCards.map(item => (
                        <React.Fragment key={item?.id}>
                          {item.card?.event?.EventContact?.mainPhone && (
                            <p
                              style={{
                                fontSize: px(20),
                                lineHeight: px(26),
                              }}
                              className="font-normal text-[#0A84FE]"
                            >
                              {item?.card?.event?.EventContact?.mainPhone}
                            </p>
                          )}
                          {item.card?.event?.EventContact?.secondaryPhone && (
                            <p
                              style={{
                                fontSize: px(20),
                                lineHeight: px(26),
                              }}
                              className="font-normal text-[#0A84FE]"
                            >
                              {item?.card?.event?.EventContact?.secondaryPhone}
                            </p>
                          )}
                        </React.Fragment>
                      ))}
                    </p>
                    {sortedCards.map(
                      item =>
                        item.card?.event?.EventContact?.mail && (
                          <div key={item?.id} className="flex items-center">
                            <p
                              style={{
                                fontSize: px(15),
                                lineHeight: px(20),
                                paddingRight: px(10),
                              }}
                              className="font-normal"
                            >
                              Email:
                            </p>
                            <p
                              style={{
                                fontSize: px(20),
                                lineHeight: px(26),
                              }}
                              className="font-normal text-[#0A84FE]"
                            >
                              <p
                                style={{
                                  fontSize: px(20),
                                  lineHeight: px(26),
                                }}
                                className="font-normal text-[#0A84FE]"
                              >
                                {item?.card?.event?.EventContact?.mail}
                              </p>
                            </p>
                          </div>
                        ),
                    )}
                  </div>
                </FooterDropdown>
                {sortOption?.id !== 6 && (
                  <Button
                    onClick={() => onClickButtonDelete(sortedCards[activeIndex]?.id)}
                    className="w-full"
                    height={60}
                    borderRadius={0}
                    marginTop={20}
                    marginBottom={20}
                  >
                    Удалить карту
                  </Button>
                )}
              </div>
              {/* <SearchCard
                title="Клубные карты"
                isOpen={show}
                onClose={onClose}
                buttonTitle="Найти"
                onChangeValues={onChangeValues}
                values={searchValue}
              /> */}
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
          {sendModalOpen && (
            <CustomAlert
              onClickButtonSubmit={() => {
                handleSendMail();
              }}
              onClickButtonClose={() => setSendModalOpen(false)}
              title="Отправить на почту список Клубных Карт?"
              buttonLeftText="Нет"
              buttonRightText="Да"
            />
          )}
          {successModalOpen && (
            <CustomAlert
              onClickButtonSubmit={() => {
                setSuccessModalOpen(false);
              }}
              onClickButtonClose={() => setSuccessModalOpen(false)}
              title="Список Клубных Карт успешно отправлен на Ваш электронный адрес"
              buttonRightText="Ок"
            />
          )}
          {errorModalOpen && (
            <CustomAlert
              onClickButtonSubmit={() => setErrorModalOpen(false)}
              onClickButtonClose={() => setErrorModalOpen(false)}
              title="Email не найден"
              buttonRightText="Закрыть"
            />
          )}
          <SortModal
            closeButton
            title="Клубные карты"
            show={showSortModal}
            onClose={() => setShowSortModal(false)}
            options={sortOptionsCards}
            onChange={option => {
              setSortOption(option);
              setShowSortModal(false);
            }}
          />
          {showCardTypeView && (
            <CardTypeViewModal
              showCardTypeView={showCardTypeView}
              setShowCardTypeView={setShowCardTypeView}
              data={sortedCards}
              activeIndex={activeIndex}
              onClickButtonDelete={onClickButtonDelete}
              handleComponentClick={handleComponentClick}
              openDropdownIds={openDropdownIds}
            />
          )}
          <div className="bottom_overlay-buttons">
            <div
              style={{
                gap: px(10),
              }}
              className="flex"
            >
              {cards.length > 0 && (
                <CircleButton
                  onClick={() => setShowSortModal(true)}
                  icon={{
                    type: TypesIcon.SORT,
                    viewBox: '0 0 25 24',
                    width: px(25),
                    height: px(23.61),
                  }}
                  className="text-[#0A84FE]"
                />
              )}
              {cards.length > 0 && (
                <CircleButton
                  icon={{
                    type: TypesIcon.SEARCH,
                    viewBox: '0 0 22 22',
                    width: px(22.36),
                    height: px(22.36),
                  }}
                  className="text-[#0A84FE]"
                />
              )}
              {cards.length > 0 && (
                <CircleButton
                  onClick={() => {
                    setShowCardTypeView(true);
                  }}
                  icon={{
                    type: TypesIcon.EYEOPEN,
                    viewBox: '0 0 26 18',
                    width: px(26.47),
                    height: px(16.87),
                  }}
                  className="text-[#0A84FE]"
                />
              )}
              {cards.length > 0 && (
                <CircleButton
                  onClick={() => setSendModalOpen(true)}
                  icon={{
                    type: TypesIcon.CARDBACK,
                    viewBox: '0 0 30 27',
                    width: px(30.48),
                    height: px(26.63),
                  }}
                  className="text-[#0A84FE]"
                />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
