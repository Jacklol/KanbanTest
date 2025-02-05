/* eslint-disable react/jsx-no-useless-fragment */
import { cancelReservation, delayReservation, rejectReservation } from '@api/booking';
import { blockUser, unblockUser } from '@api/event';
import { CustomAlert } from '@components';
import { period } from '@constants/Component/date-picker';
import { feedbackRatingSelector } from '@selectors/event-review';
import { TypesIcon } from '@types/TypesIcon';
import moment from 'moment';
import React, { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { CircleButton, Icon, Picker } from '../../../shared';
import { px } from '../../../utils';
import { CheckoutTime, ReservationStatus } from '../../constants/types';
import { useBooking } from '../../hooks';

const NOTIFICATION_TEXT = {
  CANCEL: 'ОТМЕНА ЗАЕЗДА',
  REJECT: 'ОТКАЗ В ЗАЕЗДЕ',
  CONFIRM_REJECT: 'ОТКАЗ ПОДТВЕРЖДЕН',
  CONFIRM_CANCEL: 'ОТМЕНА ПОДТВЕРЖДЕНА',
  BACK_SUM: 'СУММА К ВОЗВРАТУ',
  BACK_SIZE: 'РАЗМЕР ВОЗВРАТА',
};

export const ReservationStatusCard = ({ reserve }) => {
  console.log('reserve', reserve);

  const navigate = useNavigate();
  const currentTime = new Date();
  const startTime = useMemo(
    () => new Date(moment(reserve?.startDate).subtract(3, 'hours')),
    [reserve?.startDate],
  );

  console.log('currentTime', currentTime);
  console.log('startTime', startTime);

  const cancellationTime = new Date(reserve?.cancellationDate);

  const [showRejectAlert, setShowRejectAlert] = useState(false);
  const [isShowPickerTime, setIsShowPickerTime] = useState(false);
  const [delayTime, setDelayTime] = useState(reserve?.delay ?? 0);

  useEffect(() => {
    setDelayTime(reserve?.delay);
  }, [reserve?.delay]);

  const rating = useSelector(feedbackRatingSelector);
  const {
    data: { activeType, object },
    updateFunction: updateBookingFunc,
  } = useBooking();

  const isReservationStarted = currentTime > startTime;

  const hoursUntil = useMemo(
    () => Math.trunc((startTime - currentTime) / (1000 * 60 * 60)),
    [startTime, currentTime],
  );

  const minutesUntil = useMemo(
    () => Math.floor((startTime - currentTime - hoursUntil * (1000 * 60 * 60)) / (1000 * 60)),
    [startTime, currentTime, hoursUntil],
  );

  const navigateToObjectReviewHandler = () =>
    navigate(`/object-feedback/${object?.id}`, { state: { eventId: object?.id } });

  const isGuestBlocked = useMemo(
    () =>
      reserve?.sections?.[0]?.location?.object?.blocked_profile_on_objects?.some(
        profile => profile.profileId === reserve?.user?.id,
      ),
    [JSON.stringify(reserve)],
  );

  const refundedSum = useMemo(() => {
    const timeBetweenStartAndCancel = (startTime - cancellationTime) / (1000 * 60 * 60);
    // TODO: add logic sum refund
    /* if (timeBetweenStartAndCancel < +reserve?.sections?.[0]?.section_allowance?.refund0) return {};
    if (timeBetweenStartAndCancel < +reserve?.sections?.[0]?.section_allowance?.refund50) return 0;
    if (timeBetweenStartAndCancel < +reserve?.sections?.[0]?.section_allowance?.refund75) return 0;
    if (timeBetweenStartAndCancel < +reserve?.sections?.[0]?.section_allowance?.refund100) return 0; */
    return 0;
  }, [JSON.stringify(reserve)]);

  const objectRank = useMemo(
    () =>
      object?.EventReview?.map(review => review.totalRating)?.reduce(
        (sum, current) => sum + current,
        0,
      ) / object?.EventReview?.length,
    [object?.id],
  );

  return (
    <div
      className="flex flex-col items-center"
      style={{
        width: px(140),
        height: px(
          (reserve?.status === ReservationStatus.CONFIRMED && isReservationStarted) ||
            reserve?.status === ReservationStatus.START
            ? 250
            : 388,
        ),
        paddingTop: px(20),
        borderColor: '#444444',
        borderWidth: px(1),
        borderRadius: px(15),
      }}
    >
      {/* PAST */}
      {reserve?.status === ReservationStatus.COMPLETE && (
        <>
          <p
            style={{
              marginTop: px(21),
              marginBottom: px(30),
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
                fill={(objectRank || rating) >= item - 0.5 ? '#39ca1c' : '#FFFFFF'}
                height={px(16)}
                viewBox="0 0 15 16"
              />
            ))}
          </div>
          {activeType && (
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
                    // eslint-disable-next-line no-unused-expressions
                    isGuestBlocked
                      ? await unblockUser(object?.id, reserve?.user?.id)
                      : await blockUser(object?.id, reserve?.user?.id);
                    updateBookingFunc();
                  }}
                  icon={{
                    type: isGuestBlocked ? TypesIcon.LOCKER : TypesIcon.UNLOCK,
                    viewBox: '0 0 21 28',
                    width: px(21),
                    height: px(28),
                  }}
                  style={{ margin: '0 auto' }}
                  className={isGuestBlocked ? '!bg-[#F81902]' : 'text-[#0A84FE]'}
                />
              </div>
            </div>
          )}
          {!activeType && (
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
              <div style={{ marginBottom: px(26) }} className="flex justify-center">
                <Icon
                  viewBox="0 0 19.901 22.643"
                  width={px(34, 17)}
                  height={px(41)}
                  type={TypesIcon.HEADERBELL}
                  fill="#39CA1C"
                />
              </div>
              <div
                className="flex flex-wrap content-between justify-between"
                style={{ width: px(118), height: px(89), paddingRight: px(9) }}
              >
                <div>
                  <a
                    href={`tel:${object?.EventContact?.mainPhone}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ pointerEvents: object?.EventContact?.mainPhone ? 'auto' : 'none' }}
                  >
                    <Icon
                      viewBox="0 0 47 47"
                      width={px(47)}
                      height={px(47)}
                      type={TypesIcon.PHONERED}
                    />
                  </a>
                </div>
                <div style={{ paddingTop: px(9) }}>
                  <a
                    href={object?.EventContact?.telegramLink}
                    target="_blank"
                    rel="noreferrer"
                    style={{ pointerEvents: object?.EventContact?.telegramLink ? 'auto' : 'none' }}
                  >
                    <Icon
                      viewBox="0 0 50 50"
                      width={px(29)}
                      height={px(29)}
                      type={TypesIcon.TELEGRAM}
                    />
                  </a>
                </div>
                <div style={{ paddingLeft: px(9) }}>
                  <Icon
                    viewBox="29.865 29.999"
                    width={px(30)}
                    height={px(30)}
                    type={TypesIcon.WHATSAPP}
                  />
                </div>
                <div>
                  <a
                    href={object?.EventContact?.viberLink}
                    target="_blank"
                    rel="noreferrer"
                    style={{ pointerEvents: object?.EventContact?.viberLink ? 'auto' : 'none' }}
                  >
                    <Icon
                      viewBox="0 0 28.814 31.106"
                      width={px(28.81)}
                      height={px(31.11)}
                      type={TypesIcon.VIBERSMALL}
                    />
                  </a>
                </div>
              </div>
            </div>
          )}
        </>
      )}
      {/* Предстоящее */}
      {reserve?.status === ReservationStatus.CONFIRMED && !isReservationStarted && (
        <>
          <div style={{ marginBottom: px(40), opacity: 0.3 }}>
            <Icon viewBox="0 0 41 41" width={px(41)} height={px(41)} type={TypesIcon.REDCLOSEMIN} />
          </div>
          <p
            aria-hidden
            className="text-[#FFFFFF] hover:text-[#0A84FE]"
            style={{
              marginBottom: px(39),
              fontSize: px(15),
              lineHeight: px(20),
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
              marginBottom: px(4),
              fontSize: px(10),
              lineHeight: px(14),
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
              marginBottom: px(13),
              fontSize: px(20),
              lineHeight: px(27),
              color: '#ffffff',
              opacity: 0.5,
            }}
          >
            <span>{hoursUntil}</span>
            <span
              style={{ fontSize: px(6), lineHeight: px(13), fontWeight: 400, color: '#05FCDD' }}
            >
              ч.
            </span>
            <span>{minutesUntil}</span>
            <span
              style={{ fontSize: px(6), lineHeight: px(13), fontWeight: 400, color: '#05FCDD' }}
            >
              мин.
            </span>
          </p>
          <p
            style={{
              marginBottom: px(4),
              fontSize: px(10),
              lineHeight: px(14),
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
              lineHeight: px(27),
              color: '#FF0A0A',
            }}
          >
            <span>{hoursUntil - 120 > 0 ? hoursUntil - 120 : '00'}</span>
            <span
              style={{
                fontSize: px(6),
                lineHeight: px(13),
                fontWeight: 400,
                color: '#05FCDD',
                opacity: 0.5,
              }}
            >
              ч.
            </span>
            <span>{hoursUntil - 120 > 0 ? minutesUntil : '00'}</span>
            <span
              style={{
                fontSize: px(6),
                lineHeight: px(13),
                fontWeight: 400,
                color: '#05FCDD',
                opacity: 0.5,
              }}
            >
              мин.
            </span>
          </p>
        </>
      )}

      {/* CURRENT */}
      {((reserve?.status === ReservationStatus.CONFIRMED && isReservationStarted) ||
        reserve?.status === ReservationStatus.START) && (
        <>
          <div style={{ marginBottom: px(19) }}>
            <Icon
              viewBox="0 0 19.901 22.643"
              width={px(34, 17)}
              height={px(41)}
              type={TypesIcon.HEADERBELL}
              fill="#39CA1C"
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
          <p
            style={{
              marginBottom: px(40),
              fontSize: px(15),
              lineHeight: px(20),
              color: '#ffffff',
            }}
            onClick={() => {
              if (reserve?.status !== ReservationStatus.START) setIsShowPickerTime(true);
            }}
          >
            ЗАДЕРЖКА
          </p>

          <Picker
            singleItem
            title="Время"
            show={isShowPickerTime}
            onClose={() => setIsShowPickerTime(false)}
            data={{
              delay: period.period,
            }}
            onChange={({ delay }) => {
              setDelayTime(CheckoutTime[delay]);
              delayReservation(reserve.id, { delay: CheckoutTime[delay] });
            }}
            value={{
              delayTime,
            }}
            button
            isLine
          />
          {reserve?.status === ReservationStatus.CONFIRMED ? (
            <p
              className="flex items-end"
              style={{
                gap: px(6),
                marginBottom: px(13),
                fontSize: px(20),
                lineHeight: px(27),
                color: '#FF0A0A',
              }}
            >
              <span>{delayTime >= 60 ? delayTime / 60 : 0}</span>
              <span
                style={{
                  fontSize: px(6),
                  lineHeight: px(13),
                  fontWeight: 400,
                  color: '#05FCDD',
                  opacity: 0.5,
                }}
              >
                ч.
              </span>
              <span>{delayTime === 30 ? delayTime : 0}</span>
              <span
                style={{
                  fontSize: px(6),
                  lineHeight: px(13),
                  fontWeight: 400,
                  color: '#05FCDD',
                  opacity: 0.5,
                }}
              >
                мин.
              </span>
            </p>
          ) : null}
        </>
      )}
      {/* REJECTED / CANCELLED */}
      {(reserve?.status === ReservationStatus.REJECTED ||
        reserve?.status === ReservationStatus.CANCELLED) && (
        <>
          <div style={{ marginBottom: px(40) }}>
            <Icon viewBox="0 0 41 41" width={px(41)} height={px(41)} type={TypesIcon.REDCLOSEMIN} />
          </div>
          <p
            style={{
              marginBottom: px(19),
              fontSize: px(15),
              lineHeight: px(20),
              fontWeight: 400,
              color: '#FFFFFF',
            }}
          >
            {reserve?.status === ReservationStatus.REJECTED
              ? NOTIFICATION_TEXT.REJECT
              : NOTIFICATION_TEXT.CANCEL}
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
            {reserve?.status === ReservationStatus.REJECTED
              ? NOTIFICATION_TEXT.CONFIRM_REJECT
              : NOTIFICATION_TEXT.CONFIRM_CANCEL}
          </p>
          {((reserve?.status === ReservationStatus.REJECTED && activeType) ||
            (reserve?.status === ReservationStatus.CANCELLED && !activeType)) && (
            <div style={{ marginBottom: px(30) }}>
              <Icon
                viewBox="0 0 37.423 40.211"
                width={px(36.35)}
                height={px(39.11)}
                type={TypesIcon.FINGER}
              />
            </div>
          )}
          {((reserve?.status === ReservationStatus.REJECTED && !activeType) ||
            (reserve?.status === ReservationStatus.CANCELLED && activeType)) && (
            <div style={{ marginTop: px(10.11), marginBottom: px(34.2) }}>
              <Icon
                viewBox="0 0 32.988 41.772"
                width={px(19.59)}
                height={px(24.81)}
                type={TypesIcon.CONFIRMGREEN}
              />
            </div>
          )}
          {(!(activeType && reserve?.status === ReservationStatus.REJECTED) || !activeType) && (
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
                {activeType ? NOTIFICATION_TEXT.BACK_SUM : NOTIFICATION_TEXT.BACK_SIZE}
              </p>
              <p
                className="flex items-end justify-center"
                style={{
                  gap: px(6),
                  marginBottom: px(15),
                  fontSize: px(20),
                  lineHeight: px(27),
                  color: '#ffffff',
                  opacity: 0.5,
                }}
              >
                <span>75</span>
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
              marginBottom: px(4),
              fontSize: px(10),
              lineHeight: px(14),
              color: '#FFFFFF',
              opacity: 0.5,
            }}
          >
            СУММА К ВОЗВРАТУ
          </p>
          <p
            className="flex items-end"
            style={{
              gap: px(6),
              marginBottom: px(15),
              fontSize: px(20),
              lineHeight: px(27),
              color: '#ffffff',
              opacity: 0.5,
            }}
          >
            <span>{reserve?.prePayCost}</span>
            <span
              style={{ fontSize: px(6), lineHeight: px(19), fontWeight: 400, color: '#05FCDD' }}
            >
              РУБ.
            </span>
          </p>
          {/* <p style={{ marginBottom: px(23), fontSize: px(10), lineHeight: px(14) }}>
            ВОЗВРАТ ПОДТВЕРЖДЕН
          </p>
          <div>
            <Icon
              viewBox="0 0 32.988 41.772"
              width={px(19.59)}
              height={px(24.81)}
              type={TypesIcon.CONFIRMGREEN}
            />
          </div> */}
        </>
      )}
      {showRejectAlert && (
        <CustomAlert
          onClickButtonSubmit={() => {
            if (activeType) {
              rejectReservation(reserve?.id)
                .then(() => updateBookingFunc())
                .catch(error => console.error(error))
                .finally(() => setShowRejectAlert(false));
            } else {
              cancelReservation(reserve?.id)
                .then(() => updateBookingFunc())
                .catch(error => console.error(error))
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
