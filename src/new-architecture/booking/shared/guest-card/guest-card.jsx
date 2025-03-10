/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable no-plusplus */
/* eslint-disable unicorn/no-negated-condition */
/* eslint-disable react/jsx-no-useless-fragment */
import { addFavourites, deleteFavourites, getFavourites } from '@actions/favourites';
import { getFeedbackAverageTotal } from '@api/booking';
import { CustomAlert } from '@components';
import { RegistrationCardModal } from '@components/registration-card-modal';
import { favouritesSelector } from '@selectors/favourites';
import { TypesIcon } from '@types/TypesIcon';
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { confirmCheckIn } from '@/api/booking/confirmCheckIn';

import { CircleButton, Icon } from '../../../shared';
import { COLORS } from '../../../theme/colors';
import { px } from '../../../utils';
import { ReservationStatus } from '../../constants/types';
import { useBooking } from '../../hooks';
import { ReservationPin } from '../clock/components';

const rating = [1, 2, 3, 4, 5];

export const GuestCard = ({ reserve, guest }) => {
  const [showAlert, setShowAlert] = useState(false);
  const [rank, setRank] = useState(0);
  const [isRegistrationModalOpen, setRegistrationModalOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    data: { activeType, object },
    updateFunction: updateBookingFunc,
  } = useBooking();
  const favorites = useSelector(favouritesSelector);

  const startTime = useMemo(() => new Date(reserve?.startDate), [reserve?.startDate]);
  const timeDifference = startTime - Date.now();

  const countOfGaranties = useMemo(() => {
    let count = 0;
    if (guest?.departure?.images?.length > 0) count++;
    if (guest?.sport_achivment?.club) count++;
    if (guest?.sport_achivment?.team) count++;
    if (guest?.sport_achivment?.image) count++;
    if (guest?.recomendations?.length > 0) count++;
    if (reserve?.clubCard) count++;
    return count;
  }, [guest, reserve]);

  const showMainCard =
    activeType ||
    [
      ReservationStatus.CONFIRMED,
      ReservationStatus.START,
      ReservationStatus.CANCELLED,
      ReservationStatus.REJECTED,
    ].includes(reserve?.status);

  const showRegistrationSection =
    reserve?.status !== ReservationStatus.START &&
    !(reserve?.status === ReservationStatus.CONFIRMED && timeDifference < 0);

  const showContactIcons =
    ((reserve?.status === ReservationStatus.CONFIRMED && timeDifference > 0) ||
      reserve?.status === ReservationStatus.COMPLETE) &&
    activeType;

  const showEditProfile =
    ((reserve?.status === ReservationStatus.CONFIRMED && timeDifference > 0) ||
      [ReservationStatus.CANCELLED, ReservationStatus.REJECTED].includes(reserve?.status)) &&
    !activeType;

  const showFavoritesSection = reserve?.status === ReservationStatus.COMPLETE && !activeType;

  const cardHeight =
    (reserve?.status === ReservationStatus.CONFIRMED && timeDifference < 0) ||
    reserve?.status === ReservationStatus.START
      ? 250
      : 388;

  useEffect(() => {
    if (!activeType) {
      dispatch(getFavourites());
    }
  }, [activeType, dispatch]);

  useEffect(() => {
    if (guest?.id) {
      getFeedbackAverageTotal(guest.id).then(result => {
        setRank(result.data.data?.total_average);
      });
    }
  }, [guest?.id]);

  const navigateToFeedbackPage = () =>
    navigate('/booking/feedback', {
      state: {
        profileId: guest?.id,
        editable: reserve?.status === ReservationStatus.COMPLETE,
        reservationId: reserve?.id,
        eventId: object?.id,
      },
    });

  const navigateToEditProfilePage = () =>
    navigate('/profile/edit', {
      state: { navigateBack: `/booking/${object?.id}/reservation/${reserve?.id}` },
    });

  const handleFavouriteToggle = () => {
    const isFavourite = favorites?.some(item => item?.eventId === object?.id);
    if (isFavourite) {
      const favItem = favorites.find(item => item?.eventId === object?.id);
      dispatch(deleteFavourites({ id: favItem?.id }));
    } else {
      dispatch(addFavourites({ ...object, eventId: object?.id }));
    }
    updateBookingFunc();
  };

  const favouriteFill = favorites?.map(f => f.event?.id).includes(object?.id)
    ? COLORS.strongLimeGreen
    : COLORS.white;

  return (
    <div
      className="flex flex-col items-center"
      style={{
        width: px(140),
        height: px(cardHeight),
        borderColor: COLORS.darkGrayVery,
        borderWidth: px(1),
        borderRadius: px(15),
      }}
    >
      {showMainCard && (
        <>
          <div
            style={{
              marginTop: px(20),
              marginBottom: px(46),
              height: px(40),
              opacity:
                !reserve?.isCheckedIn && reserve?.status === ReservationStatus.START ? 0.3 : 1,
            }}
          >
            <div style={{ transform: 'rotate(90deg)', marginTop: px(4) }}>
              <ReservationPin
                onClick={() => {
                  if (reserve?.status === ReservationStatus.START) setRegistrationModalOpen(true);
                }}
                defaultOut
                text={guest?.name.slice(0, 1)}
                image={`${import.meta.env?.VITE_REACT_APP_STATIC_URL}${guest?.avatar.url}`}
                style={{
                  opacity:
                    reserve?.status === ReservationStatus.CONFIRMED && timeDifference < 0 ? 0.3 : 1,
                }}
              />
            </div>
          </div>

          {/* <div>
              <div
                style={{
                  transform: 'rotateZ(0deg)',
                  transformOrigin: '50% 50%',
                  width: px(32),
                  height: px(38.5),
                  opacity:
                    reserve?.status === ReservationStatus.CONFIRMED && timeDifference < 0 ? 0.3 : 1,
                }}
              >
                <div className="relative">
                  <div
                    className="absolute"
                    style={{
                      transform: 'scaleX(0.95)',
                      transformOrigin: '50% 50%',
                    }}
                  >
                    <div
                      style={{
                        borderRadius: '50% 50% 50% 0',
                        transformOrigin: '50% 50%',
                        transform: 'rotateZ(-45deg)',
                        width: px(32),
                        height: px(32),
                        background: COLORS.blueVivid,
                      }}
                    />
                  </div>
                  <div
                    className="absolute w-full rounded-full"
                    style={{
                      height: px(32),
                      padding: px(1.5),
                      background: COLORS.blueVivid,
                    }}
                  >
                    <div
                      className="isolate flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-black"
                      style={{
                        transform: 'rotateZ(0deg)',
                        background: COLORS.white,
                      }}
                    >
                      {guest?.avatar?.url ? (
                        <img
                          onClick={() => {
                            if (reserve?.status === ReservationStatus.START)
                              setRegistrationModalOpen(true);
                          }}
                          className="h-full w-full"
                          src={`${import.meta.env?.VITE_REACT_APP_STATIC_URL}${guest.avatar.url}`}
                          alt="avatar"
                        />
                      ) : guest?.name ? (
                        <span
                          onClick={() => {
                            if (reserve?.status === ReservationStatus.START)
                              setRegistrationModalOpen(true);
                          }}
                          style={{ fontSize: px(15), fontWeight: 400 }}
                        >
                          {guest.name[0].toUpperCase()}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </div> */}
          {showRegistrationSection && (
            <div className="flex flex-col items-center">
              <button
                type="button"
                onClick={() => setRegistrationModalOpen(true)}
                className="text-[#FFFFFF] hover:text-[#0a84fe]"
                style={{
                  marginBottom: px(43),
                  fontSize: px(15),
                  lineHeight: px(15),
                  fontWeight: 400,
                }}
              >
                КАРТА ГОСТЯ
              </button>
              <p
                style={{
                  marginBottom: px(11),
                  fontSize: px(10),
                  lineHeight: px(10),
                  color: COLORS.white,
                  opacity: 0.5,
                }}
              >
                ОЦЕНКА
              </p>
              <button
                type="button"
                style={{ gap: px(4.5), marginBottom: px(22.3) }}
                className="flex"
                onClick={navigateToFeedbackPage}
              >
                {rating.map(item => (
                  <Icon
                    key={item}
                    type={TypesIcon.FEEDBACKSTARGREEN}
                    width={px(15)}
                    height={px(15)}
                    fill={rank >= item - 0.5 ? COLORS.brightYellow : COLORS.white}
                    viewBox="0 0 15 16"
                  />
                ))}
              </button>
              <p
                style={{
                  marginBottom: px(11),
                  fontSize: px(10),
                  lineHeight: px(10),
                  color: COLORS.white,
                  opacity: 0.5,
                }}
              >
                ГАРАНТИИ
              </p>
              <div className="flex" style={{ gap: px(5), marginBottom: px(42) }}>
                {[1, 2, 3, 4, 5, 6].map(item =>
                  item <= countOfGaranties ? (
                    <div
                      key={item}
                      style={{
                        width: px(15),
                        height: px(4),
                        backgroundColor: COLORS.blueVivid,
                        border: COLORS.blueVivid,
                      }}
                    />
                  ) : (
                    <div
                      key={item}
                      style={{
                        width: px(15),
                        height: px(4),
                        border: `1px solid ${COLORS.blueVivid}`,
                      }}
                    />
                  ),
                )}
              </div>
              {showContactIcons && (
                <div
                  className="flex flex-wrap content-between justify-between"
                  style={{
                    width: px(100),
                    display: 'grid',
                    gridTemplateColumns: 'max-content max-content',
                    rowGap: px(21),
                    columnGap: px(41),
                  }}
                >
                  {guest?.phone && (
                    <div>
                      <a href={`tel:${guest.phone}`} target="_blank" rel="noreferrer">
                        <Icon
                          viewBox="0 0 30 30"
                          width={px(30)}
                          height={px(30)}
                          type={TypesIcon.PHONERED}
                        />
                      </a>
                    </div>
                  )}
                  {guest?.profile_social?.telegramLink && (
                    <div>
                      <a href={guest?.profile_social.telegramLink} target="_blank" rel="noreferrer">
                        <Icon
                          viewBox="0 0 30 30"
                          width={px(30)}
                          height={px(30)}
                          type={TypesIcon.TELEGRAM}
                        />
                      </a>
                    </div>
                  )}
                  {guest?.profile_social?.whatsupLink && (
                    <div>
                      <a href={guest?.profile_social.whatsupLink} target="_blank" rel="noreferrer">
                        <Icon
                          viewBox="0 0 30 30"
                          width={px(30)}
                          height={px(30)}
                          type={TypesIcon.WHATSAPP}
                        />
                      </a>
                    </div>
                  )}
                  {guest?.profile_social?.viberLink && (
                    <div>
                      <a href={guest?.profile_social.viberLink} target="_blank" rel="noreferrer">
                        <Icon
                          viewBox="0 0 30 30"
                          width={px(30)}
                          height={px(30)}
                          type={TypesIcon.VIBERSMALL}
                        />
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
          {reserve?.status === ReservationStatus.START && (
            <>
              <div>
                <p
                  style={{
                    marginTop: px(-25),
                    marginBottom: px(39),
                    fontSize: px(10),
                    lineHeight: px(14),
                    color: COLORS.white,
                    opacity: 0.5,
                  }}
                >
                  СООБЩИТЕ О ЗАЕЗДЕ
                </p>
                <button
                  type="button"
                  className={`text-[#FFFFFF] ${reserve?.isCheckedIn ? '' : 'hover:text-[#0a84fe]'}`}
                  style={{
                    width: '100%',
                    marginBottom: px(41),
                    fontSize: px(15),
                    lineHeight: px(20),
                    fontWeight: 400,
                    textAlign: 'center',
                    color: reserve?.isCheckedIn ? '#ffffff' : '#0A84FE',
                  }}
                  disabled={reserve?.isCheckedIn}
                  onClick={() => {
                    if (!reserve?.isCheckedIn) setShowAlert(true);
                  }}
                >
                  ЗАЕХАЛ
                </button>
              </div>
              {reserve?.isCheckedIn && (
                <div>
                  <Icon
                    viewBox="0 0 32.988 41.772"
                    width={px(19.59)}
                    height={px(24.81)}
                    type={TypesIcon.CONFIRMGREEN}
                  />
                </div>
              )}
            </>
          )}
          {showEditProfile && (
            <div
              className="flex items-center justify-center"
              style={{
                marginTop: px(30),
                width: px(50),
                height: px(50),
                borderRadius: px(50),
                backgroundColor: COLORS.blueVivid,
              }}
            >
              <Icon
                onClick={navigateToEditProfilePage}
                width={px(18.51)}
                height={px(23.873)}
                viewBox="0 0 18.51 23.873"
                fill={COLORS.white}
                type={TypesIcon.PENSIL}
              />
            </div>
          )}
        </>
      )}
      {showFavoritesSection && (
        <>
          <p
            style={{
              marginTop: px(21),
              marginBottom: px(10),
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
              opacity: 0.5,
            }}
          >
            ИЗБРАННОЕ
          </p>
          <div style={{ marginBottom: px(20) }}>
            <Icon
              onClick={handleFavouriteToggle}
              type={TypesIcon.FEEDBACKBOOKING}
              width={px(55.3)}
              height={px(55.3)}
              viewBox="0 0 31 31"
              fill={favouriteFill}
            />
          </div>
          <p
            style={{
              marginTop: px(21),
              marginBottom: px(10),
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
              opacity: 0.5,
            }}
          >
            ЗАМЕТКИ
          </p>
          <div>
            <CircleButton
              onClick={() => {}}
              style={{ width: px(60), height: px(60), opacity: 0.5 }}
              className="!group-active:[&_*]:fill-[#0a84fe] ![&_*]:!fill-[#0a84fe]"
              disabled
              icon={{
                type: TypesIcon.RECORDS,
                viewBox: '0 0 39.782 39.694',
                width: px(28.86),
                height: px(28.8),
                className: `[&_*]:!stroke-[${COLORS.blueVivid}]`,
              }}
            />
          </div>
          <p
            style={{
              marginTop: px(21),
              marginBottom: px(10),
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
              opacity: 0.5,
            }}
          >
            АНАЛИТИКА
          </p>
          <div>
            <CircleButton
              onClick={() => {}}
              style={{ width: px(60), height: px(60), opacity: 0.5 }}
              className="!group-active:[&_*]:fill-[#0a84fe] ![&_*]:!fill-[#0a84fe]"
              icon={{
                type: TypesIcon.DIAGRAMS,
                viewBox: '0 0 61.584 34.768',
                width: px(36.78),
                height: px(20.76),
                className: `[&_*]:!stroke-[#0a84fe] [&_*]:!fill-[#FFFFFF]`,
              }}
            />
          </div>
        </>
      )}
      <RegistrationCardModal
        isOpen={isRegistrationModalOpen}
        onClose={() => setRegistrationModalOpen(false)}
        data={{
          profileId: guest?.id,
          eventId: reserve?.sections?.[0]?.location?.object?.id,
        }}
      />
      {showAlert && (
        <CustomAlert
          onClickButtonSubmit={() => {
            confirmCheckIn(reserve?.id)
              .then(updateBookingFunc)
              .catch(error => console.error('error', error))
              .finally(() => setShowAlert(false));
          }}
          onClickButtonClose={() => setShowAlert(false)}
          title="Подтверждаете действие?"
          single
          buttonLeftText="Нет"
          buttonRightText="Да"
        />
      )}
    </div>
  );
};

export default GuestCard;
