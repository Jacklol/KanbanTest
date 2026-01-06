import { purchaseOfAClubCard } from '@api/card-holder/purchase-of-a-club-card';
import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { SwiperSlide } from 'swiper/react';

import { getCardHolderCards } from '@/api/card-holder';
import { authSelector } from '@/selectors/auth';

import { getProfile } from '../../../../api/profile';
import { CustomAlert, FooterSlider, LoyalCard, TruncatedText } from '../../../../components';
import { profileSelector } from '../../../../selectors/profile';
import { TypesIcon } from '../../../../types/TypesIcon';
import { BackButton, CardInformation, CircleButton, ScrollButtonsContainer } from '../../../shared';
import { format2DigitDate, px } from '../../../utils';
import { useObject } from '../../hooks';
import { RequestClubCardModal } from '../request-club-card-modal/request-club-card-modal';

export const ClubCardsModal = ({ show, onClose }) => {
  const [openDropdownIds, setOpenDropdownIds] = useState([]);
  const [openRequestClubCardModal, setOpenRequestClubCardModal] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const dispatch = useDispatch();
  const profile = useSelector(profileSelector);
  const auth = useSelector(authSelector);
  const [profileCards, setProfileCards] = useState([]);

  useEffect(() => {
    if (!profile?.id && auth) {
      dispatch(getProfile());
    }
  }, [auth, dispatch, profile?.id]);

  const getProfileCards = async () => {
    const cards = await getCardHolderCards();
    setProfileCards(cards.data ?? []);
  };

  useEffect(() => {
    if (auth) {
      void getProfileCards();
    }
  }, [auth]);

  const {
    data: { object },
  } = useObject();
  const clubCards = useMemo(
    () => object?.ClubCards?.filter(clubCard => !clubCard?.deletedAt),
    [object]
  );

  const currentCard = clubCards?.[activeIndex];

  const handleComponentClick = id => {
    if (openDropdownIds.includes(id)) {
      setOpenDropdownIds(openDropdownIds.filter(item => item !== id));
    } else {
      setOpenDropdownIds([...openDropdownIds, id]);
    }
  };
  useEffect(() => {
    if (show) {
      document.documentElement.classList.add('lock');
    } else {
      document.documentElement.classList.remove('lock');
    }

    return () => document.documentElement.classList.remove('lock');
  }, [show]);

  const onRealIndexChange = element => {
    setActiveIndex(element);
  };
  const slider = useMemo(
    () =>
      clubCards?.map(card => ({
        data: {
          bgImg: card?.image?.url,
          cardNumber: card?.id,
          ownerName: 'ИМЯ ВЛАДЕЛЬЦА',
          ownerSurname: card?.surname,
          cardType: card?.name,
          cardDiscount: card?.cardDiscount,

          displayLogo: card?.displayLogo,
          logoSrc: object?.EventAttachment?.filter(attachment => attachment.type === 'LOGO')[0]
            ?.imageUrl,
          openUntill: format2DigitDate(card?.openUntill),
          cardPaymentType: card?.cardPaymentType,
        },
      })),
    [clubCards]
  );

  const rubButtonHandler = () => {
    if (currentCard?.id !== undefined) {
      const cartId = currentCard?.id;
      purchaseOfAClubCard(cartId)
        .then(res => {
          const { paymentLink } = res.data.data;
          window.location.href = paymentLink;
        })
        .catch(error => console.error(error));
    }
  };

  const isDisabledCurrentCard = profileCards.some(card => card.cardId === currentCard?.id);

  return (
    <>
      <div className="draggable-modal-container z-[101]">
        <div className="global-container">
          <BackButton onClick={onClose} />
          <main
            style={{
              height: '100dvh',
            }}
          >
            <div
              style={{ paddingBottom: px(80), maxHeight: '100%' }}
              className="scrollable-container"
            >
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
                  textBefore: 'Виртуальные карты лояльности для постоянных гостей. Электро',
                  textAfter:
                    'Виртуальные карты лояльности для постоянных гостей. Электронные карты, повторяющие все условия и правила ваших пластиковых  карт. Предназначены для покупок и бронирований на платформе. Универсальные. Уникальные. Быстрые и безопасные. Создавайте и пользуйтесь.',
                  lines: 2,
                  textLength: 90,
                }}
                style={{
                  paddingLeft: px(27),
                  paddingRight: px(27),
                }}
              />
              {clubCards?.length > 0 ? (
                <div
                  className="w-full"
                  style={{
                    padding: `${px(16)} ${px(15)} ${px(60)} ${px(15)}`,
                  }}
                >
                  <FooterSlider
                    slidesPerView={2}
                    gap={20}
                    cards
                    pagination
                    onRealIndexChange={onRealIndexChange}
                    centeredSlides
                  >
                    {slider?.map(item => (
                      <SwiperSlide key={item?.data?.cardNumber} className="swiper-slide">
                        <div className="flex w-full justify-center">
                          <LoyalCard
                            color="#fff"
                            data={{
                              bgImg: item?.data?.bgImg,
                              cardNumber: item?.data?.cardNumber,
                              ownerName: item?.data?.ownerName,
                              ownerSurname: item?.data.ownerSurname,
                              cardType: item?.data?.cardType,
                              percent: item?.data?.cardDiscount,
                              openUntill: item?.data?.openUntill,
                              logo: {
                                logoSrc: item?.data?.logoSrc,
                                showLogo: item?.data?.displayLogo,
                              },
                            }}
                          />
                        </div>
                      </SwiperSlide>
                    ))}
                  </FooterSlider>
                  <div>
                    <CardInformation
                      key={`cardInfoBlocks-${activeIndex}`}
                      data={[
                        {
                          id: 1,
                          title: { label: 'Имя карты' },
                          value: currentCard?.name,
                        },
                        {
                          id: 2,
                          title: { label: 'Статус карты' },
                          value: `${currentCard?.cardDiscount || 0}%`,
                          color: '#FA0202',
                        },
                        {
                          id: 3,
                          title: { label: 'Срок действия' },
                          value: `${currentCard?.activeDate || ''}`,
                        },
                        {
                          id: 4,
                          title: { label: 'Пименение для (число Гостей)' },
                          value: currentCard?.people === -1 ? '1+' : currentCard?.people,
                        },
                        currentCard?.cardPaymentType !== 'FREE' && {
                          id: 5,
                          title: { label: 'Условия получения' },
                          value: currentCard?.receiptConditions,
                        },
                      ]}
                    />
                    <CardInformation
                      key={`cardInfoDropdowns-${activeIndex}`}
                      handleComponentClick={handleComponentClick}
                      data={[
                        {
                          id: 1,
                          title: { label: 'Общая информация' },
                          text: currentCard?.generalInformation,
                          disabled: currentCard?.generalInformation === '',
                        },
                        {
                          id: 2,
                          title: { label: 'Где применяется' },
                          text: currentCard?.applicationScope,
                          disabled: currentCard?.applicationScope === '',
                        },
                        {
                          id: 3,
                          title: { label: 'Соглашение' },
                          text: currentCard?.agreement,
                          disabled: currentCard?.agreement === '',
                        },
                        {
                          id: 4,
                          title: { label: 'Регламент использования' },
                          text: currentCard?.useTerms,
                          disabled: currentCard?.useTerms === '',
                        },
                      ]}
                      dropDown
                    />
                  </div>
                </div>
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
              {currentCard?.cardPaymentType === 'FREE' && (
                <ScrollButtonsContainer>
                  <CircleButton
                    onClick={() => {
                      setOpenRequestClubCardModal(true);
                    }}
                    disabled={isDisabledCurrentCard}
                    icon={{
                      type: TypesIcon.HAND,
                      viewBox: '0 0 19 26',
                      width: px(19.34),
                      height: px(25.49),
                    }}
                    className="text-[#0A84FE]"
                  />
                </ScrollButtonsContainer>
              )}
              {currentCard?.cardPaymentType === 'PAID' && (
                <ScrollButtonsContainer>
                  <CircleButton
                    onClick={rubButtonHandler}
                    disabled={isDisabledCurrentCard}
                    icon={{
                      type: TypesIcon.RUB,
                      viewBox: '0 0 24 24',
                      width: px(24),
                      height: px(24),
                    }}
                    className="flex items-center justify-center text-[#0A84FE]"
                  />
                </ScrollButtonsContainer>
              )}
            </div>
          </main>
        </div>
      </div>
      {openRequestClubCardModal && (
        <RequestClubCardModal
          show={openRequestClubCardModal}
          onClose={() => {
            setOpenRequestClubCardModal(false);
          }}
          title="Запрос Клубной Карты"
          data={{
            cardId: currentCard?.id,
            profileId: profile?.id,
            activeDate: currentCard?.activeDate,
          }}
          onSubmit={() => {
            setProfileCards(prev => [...prev, { cardId: currentCard?.id }]);
          }}
          setShowAlert={setShowAlert}
        />
      )}
      {showAlert && (
        <CustomAlert
          onClickButtonSubmit={() => setShowAlert(false)}
          specialTitle
          buttonRightText="Ок"
          single
          paddingLeftRight={px(23)}
        />
      )}
    </>
  );
};

export default ClubCardsModal;
