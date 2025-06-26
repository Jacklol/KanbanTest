import { getRegistrationCard } from '@actions/profile';
import { getFeedbackAverageTotal } from '@api/booking';
import { addLeadingZeros } from '@constants/Function';
import { px } from '@constants/Px/index';
import { TypesIcon } from '@types/TypesIcon';
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';

import { ClubCardViewModal } from '../new-architecture/shared/modal';
import { Banner } from './banner';
import { Icon } from './Icon';
import { LoaderComponent } from './loader';
import { Modal } from './portals';
import { Slider } from './slider';

const rating = [1, 2, 3, 4, 5];

export const RegistrationCardModal = ({
  isOpen,
  onClose,
  data: { profileId, eventId, defaultRegistrationCardData },
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [registrationCardData, setRegistrationCardData] = useState(defaultRegistrationCardData);
  const [activeClubCard, setActiveClubCard] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [rank, setRank] = useState(0);

  const navigateToFeedbackPage = () => navigate('/booking/feedback', { state: { profileId } });

  useEffect(() => {
    const fetchData = async () => {
      if (!isOpen || registrationCardData) return;
      if (!eventId || !profileId) return;
      setIsLoading(true);
      try {
        const result = await dispatch(getRegistrationCard({ profileId, eventId }));
        if (result?.payload?.data) {
          setRegistrationCardData(result.payload.data);
        }
      } catch (error) {
        console.error('Error fetching registration card data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [isOpen, profileId, eventId, registrationCardData]);

  useEffect(() => {
    if (!isOpen) {
      setRegistrationCardData();
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.documentElement.classList.add('lock');
    } else {
      document.documentElement.classList.remove('lock');
    }

    return () => document.documentElement.classList.remove('lock');
  }, [isOpen]);

  console.log('registrationCardData', registrationCardData);

  // mapped received information
  const registrationCardInformation = useMemo(
    () => ({
      id: `ID: ${addLeadingZeros(registrationCardData?.id) || '0000'}`,
      name: `${registrationCardData?.name || ''} ${registrationCardData?.surname || ''}`,
      recommends:
        registrationCardData?.recommends?.map(r => `ID: ${addLeadingZeros(r.recommendedId)}`) || [],
      sportAchievementsTeam: registrationCardData?.sportAchivments?.team || '',
      sportAchievementsClub: registrationCardData?.sportAchivments?.club || '',
      sportAchievementsAthletesBook: registrationCardData?.sportAchivments?.image?.url || '',
      clubCards: registrationCardData?.ClubCardHolder || [],
      images: registrationCardData?.departure?.images || [],
    }),
    [registrationCardData],
  );

  const [showCardTypeView, setShowCardTypeView] = useState(false);

  useEffect(() => {
    if (Number.isInteger(profileId) === true) {
      getFeedbackAverageTotal(profileId).then(result => setRank(result.data.data?.total_average));
    }
  }, [profileId]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Регистрационная карта">
      {isLoading && <LoaderComponent />}
      <>
        <div className="cursor-pointer" style={{ height: px(290) }}>
          <Slider
            images={
              registrationCardInformation?.images.length > 0
                ? registrationCardInformation?.images
                    ?.sort((a, b) => {
                      if (a.priority === 1 && b.priority !== 1) return -1;
                      if (a.priority !== 1 && b.priority === 1) return 1;
                      return a.priority - b.priority;
                    })
                    ?.map(item => ({
                      type: 'image',
                      src: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${item?.url}` || '',
                    }))
                : []
            }
            isOpen={isOpen}
          />
        </div>
        <div className="container">
          <div
            className="flex-column flex outline-white"
            style={{
              paddingBottom: px(15),
            }}
          >
            <div
              className="flex flex-col items-center justify-center"
              style={{ paddingBottom: px(20) }}
            >
              <p
                className="... w-full truncate text-center font-light"
                style={{
                  fontSize: px(32),
                  lineHeight: px(32),
                  marginTop: px(8),
                  marginBottom: px(4),
                }}
              >
                {registrationCardInformation?.name}
              </p>
              <p
                className="font-normal"
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                }}
              >
                {registrationCardInformation?.id}
              </p>
            </div>
            <div className="flex flex-col items-start justify-start">
              <h3
                className="font-light"
                style={{
                  fontSize: px(32),
                  lineHeight: px(43),
                }}
              >
                Оценка
              </h3>
              <p style={{ fontSize: px(15), lineHeight: px(20), fontWeight: 400 }}>
                От владельцев объектов
              </p>
              <div
                className="flex items-center justify-center font-normal text-[#39CA1C]"
                style={{
                  marginTop: px(29),
                  marginBottom: px(31),
                  fontSize: px(20),
                  lineHeight: px(26),
                  gap: px(10),
                }}
                aria-hidden
              >
                <button
                  type="button"
                  className="flex flex-row"
                  style={{ gap: px(4.7) }}
                  onClick={navigateToFeedbackPage}
                >
                  {rating.map(star => (
                    <Icon
                      key={star}
                      type={
                        rank >= star - 0.5
                          ? TypesIcon.LITTLEFEEDBACKSTARFILL
                          : TypesIcon.LITTLEFEEDBACKSTARBORDER
                      }
                      width={px(15)}
                      height={px(16)}
                      viewBox="0 0 15 16"
                    />
                  ))}
                </button>
                {/* <p>10</p>
                <p>Отзывов</p> */}
              </div>
              <div className="flex w-full flex-col items-start justify-start">
                <h3
                  className="font-light"
                  style={{
                    paddingBottom: px(25),
                    fontSize: px(32),
                    lineHeight: px(43),
                  }}
                >
                  Гарантии
                </h3>
                <div className="flex w-full flex-col " style={{ gap: px(24) }}>
                  <div className="flex flex-col">
                    <h4 className="font-[400]" style={{ lineHeight: px(26) }}>
                      Рекомендации
                    </h4>
                    {registrationCardInformation?.recommends.length > 0 ? (
                      <div className="flex flex-col items-start justify-start">
                        {registrationCardInformation?.recommends?.map(recommendedId => (
                          <p
                            key={recommendedId}
                            style={{ fontSize: px(15), lineHeight: px(20), fontWeight: 400 }}
                          >
                            {recommendedId}
                          </p>
                        ))}
                      </div>
                    ) : (
                      ''
                    )}
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-[400]" style={{ lineHeight: px(26) }}>
                      Спортивная команда
                    </h4>
                    {registrationCardInformation?.sportAchievementsTeam && (
                      <p
                        style={{ fontSize: px(15), lineHeight: px(20) }}
                        className="w-full break-words font-normal "
                      >
                        {registrationCardInformation?.sportAchievementsTeam}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-[400]" style={{ lineHeight: px(26) }}>
                      Спортивный клуб
                    </h4>
                    {registrationCardInformation?.sportAchievementsClub && (
                      <p
                        style={{ fontSize: px(15), lineHeight: px(20) }}
                        className="w-full break-words font-normal "
                      >
                        {registrationCardInformation?.sportAchievementsClub}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-[400]" style={{ lineHeight: px(26) }}>
                      Книжка спортсмена
                    </h4>
                    {registrationCardInformation?.sportAchievementsAthletesBook ? (
                      <a
                        href={`${import.meta.env.VITE_REACT_APP_STATIC_URL}${
                          registrationCardInformation?.sportAchievementsAthletesBook
                        }`}
                        className="... truncate font-normal text-[#0A84FE]"
                        target="_blank"
                        style={{ fontSize: px(15), lineHeight: px(20) }}
                        rel="noreferrer"
                      >
                        Просмотреть изображение
                      </a>
                    ) : (
                      ''
                    )}
                  </div>
                  <div className="flex flex-col">
                    <h4
                      className="font-[400]"
                      style={{ lineHeight: px(20), marginTop: px(3), marginBottom: px(1) }}
                    >
                      Клубные карты
                    </h4>
                    {registrationCardInformation?.clubCards?.length > 0
                      ? registrationCardInformation?.clubCards?.map(item => (
                          <button
                            type="button"
                            key={item?.id}
                            className="flex items-center justify-start"
                            style={{ gap: px(40) }}
                            onClick={() => {
                              setShowCardTypeView(true);
                              setActiveClubCard(item);
                            }}
                          >
                            <p style={{ fontSize: px(15) }} className="font-normal text-[#0A84FE]">
                              {item?.id}
                            </p>
                            <p style={{ fontSize: px(15) }} className="font-normal text-[#0A84FE]">
                              {item?.card?.name}
                            </p>
                          </button>
                        ))
                      : ''}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ paddingBottom: px(60) }}>
          <Banner />
        </div>
        {showCardTypeView && (
          <ClubCardViewModal
            showCardTypeView={showCardTypeView}
            setShowCardTypeView={setShowCardTypeView}
            data={activeClubCard.card}
            removeDeleteButton
            cardHolderId={{ ...activeClubCard, profile: registrationCardInformation }}
          />
        )}
      </>
    </Modal>
  );
};

export default RegistrationCardModal;
