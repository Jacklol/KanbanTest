/* eslint-disable react/jsx-no-useless-fragment */
import { cancelReservation, delayReservation, rejectReservation } from '@api/booking';
import { blockUser, unblockUser } from '@api/event';
import { CustomAlert } from '@components';
import { period } from '@constants/Component/date-picker';
import { feedbackRatingSelector } from '@selectors/event-review';
import { TypesIcon } from '@types/TypesIcon';
import { differenceInMinutes } from 'date-fns';
import React, { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { CircleButton, Icon, Picker } from '../../../shared';
import { px } from '../../../utils';
import { CheckoutTime, ReservationStatus } from '../../constants/types';
import { useBooking } from '../../hooks';
import { authActiveIdSelector, authActiveType } from '@/selectors/auth';
import { profileByIdSelector, profileSelector } from '@/selectors/profile';

const NOTIFICATION_TEXT = {
  CANCEL: 'ОТМЕНА ЗАЕЗДА',
  REJECT: 'ОТКАЗ В ЗАЕЗДЕ',
  CONFIRM_REJECT: 'ОТКАЗ ПОДТВЕРЖДЕН',
  CONFIRM_CANCEL: 'ОТМЕНА ПОДТВЕРЖДЕНА',
  BACK_SUM: 'СУММА К ВОЗВРАТУ',
  BACK_SIZE: 'РАЗМЕР ВОЗВРАТА',
};

export const ReservationStatusCard = ({ reserve }) => {
  const navigate = useNavigate();
  const currentTime = new Date();
  const startTime = useMemo(() => new Date(reserve?.startDate), [reserve?.startDate]);
  const endDate = useMemo(() => new Date(reserve?.endDate), [reserve?.endDate]);

  const bookingDuration = differenceInMinutes(endDate, startTime);

  const [showRejectAlert, setShowRejectAlert] = useState(false);
  const [isShowPickerTime, setIsShowPickerTime] = useState(false);
  const [delayTime, setDelayTime] = useState(reserve?.delay ?? 0);
  const rating = useSelector(feedbackRatingSelector);

  useEffect(() => {
    setDelayTime(reserve?.delay);
  }, [reserve?.delay]);

  const {
    data: { activeType, object },
    updateFunction: updateBookingFunc,
  } = useBooking();

  const type = useSelector(authActiveType);
  const profile = useSelector(
    type === 'administeredProfile' ? profileByIdSelector : profileSelector,
  );

  const selectorId = useSelector(authActiveIdSelector);
  const authId = selectorId === 100_000_000 ? profile?.id : selectorId;

  const isObjectOwnerOrAdmin =
    object?.EventAdmin.some(admin => admin?.id === authId) ||
    object?.id === authId ||
    object?.createdById === authId;

  console.log('isObjectOwnerOrAdmin', isObjectOwnerOrAdmin);

  const isReservationStarted = currentTime > startTime;
  const hoursUntil = useMemo(
    () => Math.trunc((startTime - currentTime) / (1000 * 60 * 60)),
    [startTime, currentTime],
  );
  const minutesUntil = useMemo(
    () => Math.floor((startTime - currentTime - hoursUntil * (1000 * 60 * 60)) / (1000 * 60)),
    [startTime, currentTime, hoursUntil],
  );

  const isGuestBlocked = useMemo(
    () =>
      reserve?.sections?.[0]?.location?.object?.BlockedProfileOnObject?.some(
        profile => profile.profileId === reserve?.user?.id,
      ),
    [reserve],
  );

  const objectRank = useMemo(() => {
    if (object?.EventReview && object.EventReview.length > 0) {
      const total = object.EventReview.reduce((sum, review) => sum + review.totalRating, 0);
      return total / object.EventReview.length;
    }
    return 0;
  }, [object]);

  const containerHeight =
    (reserve?.status === ReservationStatus.CONFIRMED && isReservationStarted) ||
    reserve?.status === ReservationStatus.START
      ? 250
      : 388;

  const containerStyle = {
    width: px(140),
    height: px(containerHeight),
    paddingTop: px(20),
    borderColor: '#444444',
    borderWidth: px(1),
    borderRadius: px(15),
  };

  const delayPeriods = period.period.filter((item, index) => {
    const minutes = index === 0 ? 30 : index * 60;
    return minutes <= bookingDuration;
  });

  const navigateToObjectReviewHandler = () => {
    if (isObjectOwnerOrAdmin) return;
    navigate(`/object-feedback/${object?.id}`, { state: { eventId: object?.id } });
  };

  const renderPastSection = () => (
    <>
      <p
        style={{
          marginTop: px(24),
          marginBottom: px(27),
          fontSize: px(10),
          lineHeight: px(14),
          color: '#ffffff',
          opacity: 0.5,
        }}
      >
        ОЦЕНКА
      </p>
      <div
        style={{ gap: px(4.5), marginBottom: px(60) }}
        className="flex"
        aria-hidden
        onClick={navigateToObjectReviewHandler}
      >
        {[1, 2, 3, 4, 5].map(item => (
          <Icon
            key={item}
            type={TypesIcon.FEEDBACKSTARGREEN}
            width={px(15)}
            height={px(16)}
            viewBox="0 0 15 16"
            fill={(objectRank || rating) >= item - 0.5 ? '#39ca1c' : '#FFFFFF'}
          />
        ))}
      </div>
      {activeType ? (
        <div>
          <p
            style={{
              marginBottom: px(10),
              fontSize: px(10),
              lineHeight: px(14),
              color: '#ffffff',
              opacity: 0.5,
            }}
          >
            БЛОКИРОВКА
          </p>
          <div>
            <CircleButton
              onClick={async () => {
                await (isGuestBlocked
                  ? unblockUser(object?.id, reserve?.user?.id)
                  : blockUser(object?.id, reserve?.user?.id));
                updateBookingFunc();
              }}
              icon={{
                type: isGuestBlocked ? TypesIcon.LOCKER : TypesIcon.UNLOCK,
                viewBox: '0 0 21 28',
                width: px(21),
                height: px(28),
              }}
              style={{ margin: '0 auto', height: px(60), width: px(60) }}
              className={isGuestBlocked ? '!bg-[#F81902]' : 'text-[#0A84FE]'}
            />
          </div>
        </div>
      ) : (
        <div>
          <p
            style={{
              marginBottom: px(27),
              fontSize: px(10),
              lineHeight: px(14),
              textAlign: 'center',
              color: '#ffffff',
              opacity: 0.5,
            }}
          >
            АКЦИИ И НОВОСТИ
          </p>
          <div style={{ marginBottom: px(21) }} className="flex justify-center">
            <Icon
              viewBox="0 0 19.901 22.643"
              width={px(34, 17)}
              height={px(41)}
              type={TypesIcon.HEADERBELL}
              fill="#39ca1c"
            />
          </div>
          <p
            style={{
              marginBottom: px(9),
              fontSize: px(10),
              lineHeight: px(14),
              color: '#ffffff',
              opacity: 0.5,
              textAlign: 'center',
            }}
          >
            КОНТАКТЫ
          </p>
          <div
            className="flex flex-wrap content-between justify-between"
            style={{
              display: 'grid',
              gridTemplateColumns: 'max-content max-content',
              rowGap: px(21),
              columnGap: px(41),
            }}
          >
            {object?.EventContact?.mainPhone && (
              <div>
                <a href={`tel:${object?.EventContact?.mainPhone}`} target="_blank" rel="noreferrer">
                  <Icon
                    viewBox="0 0 30 30"
                    width={px(30)}
                    height={px(30)}
                    type={TypesIcon.PHONERED}
                  />
                </a>
              </div>
            )}
            {object?.EventContact?.telegramLink && (
              <div style={{ width: px(30), height: px(30) }}>
                <a href={object?.EventContact?.telegramLink} target="_blank" rel="noreferrer">
                  <Icon viewBox="0 0 50 50" width="100%" height="100%" type={TypesIcon.TELEGRAM} />
                </a>
              </div>
            )}
            {object?.EventContact?.whatsAppLink && (
              <div>
                <a href={object?.EventContact?.whatsAppLink} target="_blank" rel="noreferrer">
                  <Icon
                    viewBox="0 0 30 30"
                    width={px(30)}
                    height={px(30)}
                    type={TypesIcon.WHATSAPP}
                  />
                </a>
              </div>
            )}
            {object?.EventContact?.viberLink && (
              <div>
                <a href={object?.EventContact?.viberLink} target="_blank" rel="noreferrer">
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
        </div>
      )}
    </>
  );

  const renderUpcomingSection = () => (
    <>
      <div style={{ marginBottom: px(43), opacity: 0.3 }}>
        <Icon viewBox="0 0 41 41" width={px(41)} height={px(41)} type={TypesIcon.REDCLOSEMIN} />
      </div>
      <p
        aria-hidden
        className="text-[#FFFFFF] hover:text-[#0A84FE]"
        style={{
          marginBottom: px(44),
          fontSize: px(15),
          lineHeight: px(15),
          fontWeight: 400,
        }}
        onClick={() => {
          if (reserve?.status === ReservationStatus.CONFIRMED) setShowRejectAlert(true);
        }}
      >
        {activeType ? NOTIFICATION_TEXT.REJECT : NOTIFICATION_TEXT.CANCEL}
      </p>
      <p
        style={{
          marginBottom: px(7),
          fontSize: px(10),
          lineHeight: px(10),
          color: '#ffffff',
          opacity: 0.5,
        }}
      >
        ДО НАЧАЛА БРОНИ
      </p>
      <p
        className="flex items-end"
        style={{
          gap: px(6),
          marginBottom: px(21),
          fontSize: px(20),
          lineHeight: px(20),
          fontWeight: 400,
          color: '#ffffff',
          opacity: 0.5,
        }}
      >
        <span>{String(hoursUntil).padStart(2, '0')}</span>
        <span style={{ fontSize: px(6), lineHeight: px(13), color: '#05FCDD' }}>ч.</span>
        <span>{String(minutesUntil).padStart(2, '0')}</span>
        <span style={{ fontSize: px(6), lineHeight: px(13), fontWeight: 400, color: '#05FCDD' }}>
          мин.
        </span>
      </p>
      <p
        style={{
          marginBottom: px(13),
          fontSize: px(10),
          lineHeight: px(10),
          color: '#ffffff',
          opacity: 0.5,
        }}
      >
        ДО ОТМЕНЫ БЕЗ ШТРАФА
      </p>
      <p
        className="flex items-end"
        style={{
          gap: px(6),
          marginBottom: px(13),
          fontSize: px(20),
          lineHeight: px(13),
          fontWeight: 400,
          color: '#FF0A0A',
        }}
      >
        <span>{hoursUntil - 120 > 0 ? String(hoursUntil - 120).padStart(2, '0') : '00'}</span>
        <span
          style={{
            fontSize: px(6),
            lineHeight: px(4),
            color: '#05FCDD',
            opacity: 0.5,
          }}
        >
          ч.
        </span>
        <span>{hoursUntil - 120 > 0 ? String(minutesUntil).padStart(2, '0') : '00'}</span>
        <span
          style={{
            fontSize: px(6),
            lineHeight: px(4),
            fontWeight: 400,
            color: '#05FCDD',
            opacity: 0.5,
          }}
        >
          мин.
        </span>
      </p>
    </>
  );

  const renderCurrentSection = () => (
    <>
      <div style={{ marginBottom: px(19), opacity: delayTime ? 1 : 0.3 }}>
        <Icon
          viewBox="0 0 19.901 22.643"
          width={px(34, 17)}
          height={px(41)}
          type={TypesIcon.HEADERBELL}
          fill="#39ca1c"
        />
      </div>
      <p
        style={{
          marginBottom: px(39),
          fontSize: px(10),
          lineHeight: px(14),
          fontWeight: 300,
          color: '#FFFFFF',
          opacity: 0.5,
        }}
      >
        ДАЙТЕ ЗНАТЬ
      </p>
      <button
        type="button"
        style={{
          marginBottom: px(48),
          fontSize: px(15),
          lineHeight: px(20),
          fontWeight: 400,
          color: delayTime ? '#ffffff' : '#0A84FE',
        }}
        onClick={() => setIsShowPickerTime(true)}
      >
        ЗАДЕРЖКА
      </button>
      <Picker
        singleItem
        title="Время"
        show={isShowPickerTime}
        onClose={() => {
          setIsShowPickerTime(false);
        }}
        data={{ delay: delayPeriods }}
        onChange={({ delay }) => {
          const newDelay = typeof delay === 'string' ? CheckoutTime[delay] : 0;
          setDelayTime(newDelay);

          delayReservation(reserve.id, { delay: newDelay });
        }}
        value={{ delay: delayTime }}
        button
        isLine
      />
      <p
        className="flex items-end"
        style={{
          gap: px(6),
          marginBottom: px(13),
          fontSize: px(20),
          fontWeight: 400,
          lineHeight: px(13),
          color: '#FF0A0A',
          opacity: delayTime ? 1 : 0.3,
        }}
      >
        <span>{String(Math.floor(delayTime / 60)).padStart(2, '0')}</span>
        <span
          style={{
            fontSize: px(6),
            lineHeight: px(4),
            fontWeight: 400,
            color: '#05FCDD',
            opacity: 0.5,
          }}
        >
          ч.
        </span>
        <span>{String(delayTime % 60).padStart(2, '0')}</span>
        <span
          style={{
            fontSize: px(6),
            lineHeight: px(4),
            fontWeight: 400,
            color: '#05FCDD',
            opacity: 0.5,
          }}
        >
          мин.
        </span>
      </p>
    </>
  );

  const renderRejectedCancelledSection = () => {
    const isRejected = reserve?.status === ReservationStatus.REJECTED;
    const isCancelled = reserve?.status === ReservationStatus.CANCELLED;
    return (
      <>
        <div style={{ marginBottom: px(40) }}>
          <Icon viewBox="0 0 41 41" width={px(41)} height={px(41)} type={TypesIcon.REDCLOSEMIN} />
        </div>
        <p
          style={{
            marginBottom: px(39),
            fontSize: px(15),
            lineHeight: px(20),
            fontWeight: 400,
            color: '#FFFFFF',
          }}
        >
          {isRejected ? NOTIFICATION_TEXT.REJECT : NOTIFICATION_TEXT.CANCEL}
        </p>
        <p
          style={{
            marginBottom: px(10),
            fontSize: px(10),
            lineHeight: px(14),
            color: '#FFFFFF',
            opacity: 0.5,
          }}
        >
          {isRejected ? NOTIFICATION_TEXT.CONFIRM_REJECT : NOTIFICATION_TEXT.CONFIRM_CANCEL}
        </p>
        {((isRejected && activeType) || (isCancelled && !activeType)) && (
          <div style={{ marginBottom: px(30) }}>
            <Icon
              viewBox="0 0 37.423 40.211"
              width={px(36.35)}
              height={px(39.11)}
              type={TypesIcon.FINGER}
            />
          </div>
        )}
        {((isRejected && !activeType) || (isCancelled && activeType)) && (
          <div style={{ marginTop: px(10.11), marginBottom: px(34.2) }}>
            <Icon
              viewBox="0 0 32.988 41.772"
              width={px(19.59)}
              height={px(24.81)}
              type={TypesIcon.CONFIRMGREEN}
            />
          </div>
        )}
        {(!(activeType && isRejected) || !activeType) && (
          <div>
            <p
              style={{
                marginBottom: px(4),
                fontSize: px(10),
                lineHeight: px(14),
                color: '#FFFFFF',
                opacity: 0.5,
              }}
            >
              {NOTIFICATION_TEXT.BACK_SIZE}
            </p>
            <p
              style={{
                display: 'grid',
                gridTemplateColumns: `${px(6)} max-content ${px(6)}`,
                justifyContent: 'center',
                alignItems: 'flex-end',
                gap: px(6),
                marginBottom: px(19),
                fontSize: px(20),
                lineHeight: px(27),
                color: '#ffffff',
                opacity: 0.5,
                fontWeight: 400,
              }}
            >
              <span></span>
              <span>{reserve.refundAmountPersentahe.replace('%', '') ?? 0}</span>
              <span
                style={{ fontSize: px(6), lineHeight: px(19), fontWeight: 400, color: '#05FCDD' }}
              >
                %
              </span>
            </p>
          </div>
        )}
        <p
          style={{
            marginBottom: px(5),
            fontSize: px(10),
            lineHeight: px(14),
            color: '#FFFFFF',
            opacity: 0.5,
          }}
        >
          СУММА К ВОЗВРАТУ
        </p>
        <p
          style={{
            display: 'grid',
            gridTemplateColumns: `${px(6)} 1fr ${px(6)}`,
            alignItems: 'flex-end',
            gap: px(6),
            marginBottom: px(15),
            fontSize: px(20),
            lineHeight: px(27),
            color: '#FF0A0A',
            fontWeight: 400,
          }}
        >
          <span></span>
          <span>{reserve?.returnAmount ?? 0}</span>
          <span
            style={{
              fontSize: px(6),
              opacity: 0.5,
              lineHeight: px(19),
              fontWeight: 400,
              color: '#05FCDD',
            }}
          >
            РУБ.
          </span>
        </p>
      </>
    );
  };

  return (
    <div className="flex flex-col items-center" style={containerStyle}>
      {reserve?.status === ReservationStatus.COMPLETE && renderPastSection()}
      {reserve?.status === ReservationStatus.CONFIRMED &&
        !isReservationStarted &&
        renderUpcomingSection()}
      {(reserve?.status === ReservationStatus.CONFIRMED && isReservationStarted) ||
      reserve?.status === ReservationStatus.START
        ? renderCurrentSection()
        : null}
      {(reserve?.status === ReservationStatus.REJECTED ||
        reserve?.status === ReservationStatus.CANCELLED) &&
        renderRejectedCancelledSection()}
      {showRejectAlert && (
        <CustomAlert
          onClickButtonSubmit={() => {
            if (activeType) {
              rejectReservation(reserve?.id)
                .then(updateBookingFunc)
                .catch(() => {})
                .finally(() => setShowRejectAlert(false));
            } else {
              cancelReservation(reserve?.id)
                .then(updateBookingFunc)
                .catch(() => {})
                .finally(() => setShowRejectAlert(false));
            }
          }}
          onClickButtonClose={() => setShowRejectAlert(false)}
          title="Подтверждаете действие?"
          single
          buttonLeftText="Нет"
          buttonRightText="Да"
        />
      )}
    </div>
  );
};

export default ReservationStatusCard;
