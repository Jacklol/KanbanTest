import { cancelPenalty, completeReservation, surchargeReservation } from '@api/booking';
import { Checkbox, CustomAlert, Header, LoaderComponent } from '@components';
import { TypesIcon } from '@types/TypesIcon';
import { addMinutes, differenceInMinutes, isBefore } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router';

import { Button, Icon, Modal } from '../../../shared';
import { px } from '../../../utils';
import { CheckoutTime, ReservationStatus } from '../../constants/types';
import { useBooking } from '../../hooks';
import { BlueBackground } from '../../shared/blue-background/blue-background';
import { Clock } from '../../shared/clock/clock';
import { GuestCard } from '../../shared/guest-card';
import { ReservationStatusCard } from '../../shared/reservation-status-card/reservation-status-card';

export const ReservationPage = () => {
  const [showAlert, setShowAlert] = useState(false);
  const [showCloseBooking, setShowCloseBooking] = useState(false);
  const [isWithoutPenalty, setIsWithoutPenalty] = useState(true);
  const [showSearch, setShowSearch] = useState(false);

  const { id, ticketId } = useParams();
  const navigate = useNavigate();
  const {
    data: { reservationFromId, activeType, loading },
    updateFunction: updateBookingFunc,
  } = useBooking();

  const objectTimeZone = reservationFromId?.timeZone;

  const checkoutPenalty =
    reservationFromId?.sections?.[0].type === 'FISHING'
      ? reservationFromId?.priceRate.checkoutPenalty
      : reservationFromId?.priceRate.objectCheckoutPenalty;

  const checkoutTimeLimit =
    reservationFromId?.sections?.[0].type === 'FISHING'
      ? reservationFromId?.priceRate.checkoutTimeLimit
      : reservationFromId?.priceRate.objectCheckoutTimeLimit;

  const currentTime = useMemo(
    () => (objectTimeZone ? toZonedTime(new Date(), objectTimeZone) : new Date()),
    [objectTimeZone],
  );

  const [guest, setGuest] = useState();
  const [reserve, setReserve] = useState();

  const startTime = useMemo(
    () =>
      reserve?.startDate && objectTimeZone
        ? toZonedTime(new Date(reserve.startDate), objectTimeZone)
        : null,
    [reserve?.startDate, objectTimeZone],
  );
  const endTime = useMemo(
    () =>
      reserve?.endDate && objectTimeZone
        ? toZonedTime(new Date(reserve.endDate), objectTimeZone)
        : null,
    [reserve?.endDate, objectTimeZone],
  );

  const checkoutDelayMinutes = useMemo(() => {
    if (reservationFromId?.completeDate && !reservationFromId?.isPenalty && objectTimeZone) {
      const actualCheckout = toZonedTime(new Date(reservationFromId.completeDate), objectTimeZone);
      const plannedCheckout = toZonedTime(new Date(reservationFromId.endDate), objectTimeZone);
      if (isBefore(actualCheckout, plannedCheckout)) return -1;
      return differenceInMinutes(actualCheckout, plannedCheckout);
    }
    return 0;
  }, [reservationFromId, objectTimeZone]);

  const navigateToBookingMenu = () =>
    activeType ? navigate(`/booking/${id}/menu`) : navigate('/booking/menu');

  const navigateToTicketPage = () => navigate(`/booking/${id}/bookable-object/ticket/${ticketId}`);

  const navigateToBookingReservations = () =>
    activeType ? navigate(`/booking/${id}/reservations`) : navigate(`/booking/reservations`);

  const surcharge = () => {
    surchargeReservation(reserve?.id)
      .then(response => {
        if (response?.data?.data?.paymentLink)
          window.location.href = response?.data?.data?.paymentLink;
      })
      .catch(error => console.error(error));
  };

  const endDate = useMemo(() => {
    if (!objectTimeZone)
      return reservationFromId?.completeDate
        ? new Date(reservationFromId.completeDate)
        : new Date(reservationFromId?.endDate);
    const completeDate = reservationFromId?.completeDate
      ? toZonedTime(new Date(reservationFromId.completeDate), objectTimeZone)
      : null;
    const endDateZoned = toZonedTime(new Date(reservationFromId?.endDate), objectTimeZone);
    if (
      reservationFromId?.status === ReservationStatus.COMPLETE &&
      completeDate &&
      isBefore(completeDate, endDateZoned)
    ) {
      return completeDate;
    }
    return endDateZoned;
  }, [
    reservationFromId?.completeDate,
    reservationFromId?.endDate,
    reservationFromId?.status,
    objectTimeZone,
  ]);

  useEffect(() => {
    setGuest(reservationFromId?.user);
    setReserve(reservationFromId);
  }, [reservationFromId]);

  const reservationOvertimePeriod =
    reservationFromId?.status === ReservationStatus.COMPLETE
      ? reservationFromId.isPenalty
        ? (reservationFromId.penalty / checkoutPenalty) * CheckoutTime[checkoutTimeLimit]
        : 0
      : CheckoutTime[checkoutTimeLimit];

  const benefitCheckoutMinutes = reservationFromId?.sections[0]?.section_allowance.isPrefDeparture
    ? CheckoutTime[reservationFromId?.sections[0]?.section_allowance.prefDeparture]
    : 0;

  const reservationGothicPeriod = (() => {
    if (
      reservationFromId?.status === ReservationStatus.COMPLETE &&
      reservationFromId?.completeDate
    ) {
      const complete = toZonedTime(new Date(reservationFromId.completeDate), objectTimeZone);
      const end = toZonedTime(new Date(reservationFromId.endDate), objectTimeZone);
      if (isBefore(complete, addMinutes(end, benefitCheckoutMinutes))) return 0;
    }
    if (checkoutDelayMinutes > 0 && checkoutDelayMinutes < benefitCheckoutMinutes) {
      return checkoutDelayMinutes;
    }
    if (checkoutDelayMinutes < 0) {
      return 0;
    }
    return benefitCheckoutMinutes;
  })();

  return (
    <>
      {loading ? <LoaderComponent /> : null}
      <Header showSearch={showSearch} setShowSearch={setShowSearch} fixed />
      <main style={{ paddingTop: px(60), background: 'none' }}>
        <BlueBackground />
        <div className="" style={{ paddingRight: px(15), paddingLeft: px(15) }}>
          <div
            className="flex items-center justify-between"
            style={{ paddingTop: px(15), paddingBottom: px(6.6) }}
          >
            <div style={{ opacity: 0.5 }}>
              <Icon
                type={TypesIcon.CHAIR}
                viewBox="0 0 25 27"
                width={px(29.4)}
                height={px(32.42)}
                onClick={navigateToBookingMenu}
              />
            </div>
            <p
              aria-hidden
              style={{
                fontSize: px(20),
                lineHeight: px(27),
                fontWeight: 400,
                color: '#0A84FE',
              }}
              onClick={navigateToTicketPage}
            >
              {reservationFromId?.id}
            </p>
            <div>
              <Icon
                type={TypesIcon.LISTBOOKINGICON}
                viewBox="0 0 30 30"
                width={px(30)}
                height={px(30)}
                onClick={navigateToBookingReservations}
              />
            </div>
          </div>

          <div style={{ marginBottom: px(28) }}>
            {reservationFromId?.endDate ? (
              <Clock
                circle
                date={currentTime}
                single
                status={reservationFromId?.status}
                hourOvertimePayment={checkoutPenalty}
                endTime={
                  objectTimeZone
                    ? toZonedTime(
                        new Date(reservationFromId?.endDate),
                        objectTimeZone,
                      ).toISOString()
                    : new Date(reservationFromId?.endDate).toISOString()
                }
                reservations={[
                  {
                    penaltyPaymentDate: reservationFromId?.penaltyPaymentDate,
                    overtimePeriod: reservationOvertimePeriod,
                    gothicPeriod: reservationGothicPeriod,
                    endDate,
                    id: reservationFromId?.id,
                    startDate: objectTimeZone
                      ? toZonedTime(new Date(reservationFromId?.startDate), objectTimeZone)
                      : new Date(reservationFromId?.startDate),
                    objectCheckoutTimeLimit: CheckoutTime[checkoutTimeLimit],
                  },
                ]}
              />
            ) : (
              <div>
                <Clock single />
              </div>
            )}
          </div>
          <div className="flex justify-between" style={{ marginBottom: px(40) }}>
            <ReservationStatusCard reserve={reserve} />
            <GuestCard guest={guest} reserve={reserve} />
          </div>
          {((reserve?.status === ReservationStatus.CONFIRMED &&
            startTime &&
            currentTime > startTime) ||
            reserve?.status === ReservationStatus.START) && (
            <Button
              style={{
                width: '100%',
                marginBottom: px(20),
              }}
              height={60}
              fontSize={20}
              lineHeight={26}
              borderRadius={0}
              onClick={() => {
                if (
                  !activeType ||
                  (endTime &&
                    currentTime.getTime() - endTime.getTime() <
                      CheckoutTime[reservationFromId?.sections[0].section_allowance.prefDeparture] *
                        60_000)
                )
                  setShowAlert(true);
                else setShowCloseBooking(true);
              }}
            >
              Закрыть Бронь
            </Button>
          )}
          {reserve?.status === ReservationStatus.COMPLETE &&
            reserve?.penalty &&
            !activeType &&
            !reserve?.penaltyPaymentDate && (
              <Button
                style={{
                  width: '100%',
                  marginBottom: px(20),
                }}
                height={60}
                fontSize={20}
                lineHeight={26}
                borderRadius={0}
                onClick={surcharge}
              >
                Доплатить
              </Button>
            )}
          {reserve?.status === ReservationStatus.COMPLETE &&
            reserve?.penalty &&
            activeType &&
            !reserve?.penaltyPaymentDate && (
              <Button
                style={{
                  width: '100%',
                  marginBottom: px(20),
                }}
                height={60}
                fontSize={20}
                lineHeight={26}
                borderRadius={0}
                onClick={() =>
                  cancelPenalty(reserve?.id)
                    .then(() => updateBookingFunc())
                    .catch(error => console.error(error))
                }
              >
                Снять задолженность
              </Button>
            )}
          <div style={{ paddingBottom: px(20) }}>
            <p
              style={{
                fontSize: px(32),
                lineHeight: px(32),
                color: '#FFFFFF',
                opacity: 0.5,
              }}
            >
              Важно знать
            </p>
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(20),
                fontWeight: 400,
                color: '#FFFFFF',
                opacity: 0.5,
              }}
            >
              Каждая БРОНЬ имеет свои уникальные функции и переходит одна в другую автоматически.
              Например: ПРЕДСТОЯЩИЕ - ТЕКУЩИЕ - ПРОШЛЫЕ или ПРЕДСТОЯЩИЕ - ОТМЕНЕННЫЕ. БРОНЬ
              подтверждается моментально. Отказ в ЗАЕЗДЕ возможен, но не позже 24 часов. В случае
              ОТКАЗА оплата возвращается в размере 100%.
            </p>
          </div>
        </div>
        {showAlert && (
          <CustomAlert
            onClickButtonSubmit={() => {
              if (activeType) {
                completeReservation(reserve?.id, { isWithoutPenalty })
                  .then(() => updateBookingFunc())
                  .catch(error => console.error(error))
                  .finally(() => setShowAlert(false));
              } else {
                completeReservation(reserve?.id)
                  .then(() => updateBookingFunc())
                  .catch(error => console.error(error))
                  .finally(() => setShowAlert(false));
              }
            }}
            onClickButtonClose={() => setShowAlert(false)}
            title="Подтверждаете действие?"
            single
            buttonLeftText="Нет"
            buttonRightText="Да"
          />
        )}
        <Modal show={showCloseBooking} onClose={() => setShowCloseBooking(false)}>
          <div style={{ overflowY: 'auto', height: '100%', paddingBottom: px(30) }}>
            <p
              className="text-center"
              style={{
                paddingTop: px(5),
                paddingBottom: px(22),
                marginBottom: px(18),
                borderBottom: '1px solid black',
              }}
            >
              Бронирование
            </p>
            <div className="container">
              <p
                style={{
                  marginBottom: px(25),
                  fontSize: px(32),
                  lineHeight: px(43),
                  fontWeight: 300,
                }}
              >
                Закрыть бронь
              </p>
              <div className="flex items-center justify-between" style={{ marginBottom: px(23) }}>
                <div>
                  <p
                    style={{
                      fontSize: px(20),
                      lineHeight: px(27),
                    }}
                    className="font-normal"
                  >
                    С доплатой
                  </p>
                  <p
                    style={{
                      fontSize: px(15),
                      lineHeight: px(20),
                    }}
                    className="font-normal"
                  >
                    за поздний выезд
                  </p>
                </div>
                <Checkbox
                  margin
                  checked={!isWithoutPenalty}
                  onChange={() => setIsWithoutPenalty(false)}
                  style={{
                    margin: '0px',
                  }}
                />
              </div>
              <div className="flex items-center justify-between" style={{ marginBottom: px(110) }}>
                <div>
                  <p
                    style={{
                      fontSize: px(20),
                      lineHeight: px(27),
                    }}
                    className="font-normal"
                  >
                    Без доплаты
                  </p>
                  <p
                    style={{
                      fontSize: px(15),
                      lineHeight: px(20),
                    }}
                    className="font-normal"
                  >
                    за поздний выезд
                  </p>
                </div>
                <Checkbox
                  margin
                  checked={isWithoutPenalty}
                  onChange={() => setIsWithoutPenalty(true)}
                  style={{
                    margin: '0px',
                  }}
                />
              </div>
              <Button
                style={{
                  width: '100%',
                  marginBottom: px(20),
                }}
                height={60}
                fontSize={20}
                lineHeight={26}
                borderRadius={0}
                onClick={() => {
                  setShowAlert(true);
                  setShowCloseBooking(false);
                }}
              >
                Применить
              </Button>
            </div>
          </div>
        </Modal>
      </main>
    </>
  );
};
export default ReservationPage;
