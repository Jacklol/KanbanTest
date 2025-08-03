/* eslint-disable no-console */
import { cancelPenalty, completeReservation, surchargeReservation } from '@api/booking';
import ad7Image from '@assets/images/ads/7.png';
import { Checkbox, CustomAlert, Header, LoaderComponent } from '@components';
import { TypesIcon } from '@types/TypesIcon';
import { differenceInMinutes, isBefore } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import React, { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router';
import { Link } from 'react-router-dom';

import { authActiveIdSelector } from '@/selectors/auth';

import { Button, Icon, Modal } from '../../../shared';
import { px } from '../../../utils';
import { CheckoutTime, ReservationStatus } from '../../constants/types';
import { useBooking } from '../../hooks';
import { BlueBackground } from '../../shared/blue-background/blue-background';
import { Clock } from '../../shared/clock/clock';
import { GuestCard } from '../../shared/guest-card';
import { ReservationStatusCard } from '../../shared/reservation-status-card/reservation-status-card';
import ReservationFeatureList from '../reservation-feature-list/reservation-feature-list';

export const ReservationPage = () => {
  const [showAlert, setShowAlert] = useState(false);
  const [showCloseBooking, setShowCloseBooking] = useState(false);
  const [isWithoutPenalty, setIsWithoutPenalty] = useState(true);
  const [showSearch, setShowSearch] = useState(false);
  const [guest, setGuest] = useState();
  const authId = useSelector(authActiveIdSelector);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { id, ticketId } = useParams();

  const navigate = useNavigate();
  const {
    data: { reservationFromId, activeType, object, loading },
    updateFunction: updateBookingFunc,
    setData: setBooking,
  } = useBooking();

  console.log('activeType', object);

  const isObjectOwner = authId === object?.id;

  const {
    completeDate,
    isPenalty,
    endDate,
    startDate,
    timeZone,
    sections,
    priceRate,
    user,
    status,
    penalty,
    checkoutDelayTime,
    penaltyPaymentDate,
    isCheckedIn,
  } = reservationFromId || {};

  const ISOToZonedTime = date => {
    if (!date) return null;
    return timeZone ? toZonedTime(date, timeZone) : new Date(date);
  };

  const checkoutPenalty =
    sections?.[0].type === 'FISHING'
      ? priceRate?.checkoutPenalty ?? 0
      : priceRate?.objectCheckoutPenalty ?? 0;

  const checkoutTimeLimit =
    sections?.[0]?.type === 'FISHING'
      ? priceRate?.checkoutTimeLimit ?? 0
      : priceRate?.objectCheckoutTimeLimit ?? 0;

  const zonedToday = ISOToZonedTime(new Date());
  const zonedStartDate = ISOToZonedTime(startDate);
  const zonedEndDate = ISOToZonedTime(endDate);
  const zonedCompleteDate = ISOToZonedTime(completeDate);

  const checkoutDelayMinutes = useMemo(() => {
    if (timeZone) {
      if (completeDate) {
        if (isBefore(zonedCompleteDate, zonedEndDate)) return -1;
        return differenceInMinutes(zonedCompleteDate, zonedEndDate);
      }
      return differenceInMinutes(zonedToday, zonedEndDate);
    }

    return 0;
  }, [completeDate, timeZone, zonedCompleteDate, zonedEndDate, zonedToday]);

  const navigateToBookingMenu = () =>
    activeType ? navigate(`/booking/${id}/menu`) : navigate('/booking/menu');

  const navigateToTicketPage = () => {
    if (status === ReservationStatus.CONFIRMED)
      navigate(`/booking/${id}/ticket/${ticketId}?withHistoryBackNavigation=true`);
    else navigate(`/booking/${id}/bookable-object/ticket/${ticketId}`);
  };

  const navigateToBookingReservations = () => {
    setBooking({
      groupedByPinReservations: undefined,
      reservations: undefined,
      objectReservations: { data: undefined },
    });
    if (activeType) navigate(`/booking/${id}/reservations`);
    else navigate(`/booking/reservations`);
  };

  const surcharge = () => {
    surchargeReservation(ticketId)
      .then(response => {
        if (response?.data?.data?.paymentLink)
          window.location.href = response?.data?.data?.paymentLink;
      })
      .catch(error => console.error(error));
  };

  const actualEndDate = useMemo(() => {
    if (status === ReservationStatus.COMPLETE && completeDate && isBefore(completeDate, endDate)) {
      return completeDate;
    }
    return endDate;
  }, [completeDate, status, endDate]);

  useEffect(() => {
    setGuest(user);
  }, [reservationFromId, user]);

  const reservationOvertimePeriod =
    status === ReservationStatus.COMPLETE
      ? isPenalty
        ? checkoutDelayTime
        : 0
      : CheckoutTime[checkoutTimeLimit];

  const benefitCheckoutMinutes = sections?.[0]?.section_allowance?.isPrefDeparture
    ? CheckoutTime[sections?.[0]?.section_allowance.prefDeparture]
    : 0;

  const reservationGothicPeriod = (() => {
    if (
      status === ReservationStatus.COMPLETE &&
      zonedCompleteDate &&
      isBefore(zonedCompleteDate, zonedEndDate)
    )
      return 0;
    if (checkoutDelayMinutes > 0 && checkoutDelayMinutes <= benefitCheckoutMinutes) {
      return checkoutDelayMinutes;
    }
    if (checkoutDelayMinutes <= 0) {
      return 0;
    }
    return benefitCheckoutMinutes;
  })();

  const headerIcon = (() => {
    switch (status) {
      case ReservationStatus.REJECTED:
      case ReservationStatus.CANCELLED: {
        return TypesIcon.CANCELED;
      }
      case ReservationStatus.START: {
        return TypesIcon.WITHPERSON;
      }
      case ReservationStatus.CONFIRMED: {
        return TypesIcon.CURRENT;
      }
      case ReservationStatus.COMPLETE: {
        return TypesIcon.CURRENT;
      }
      default: {
        return TypesIcon.CURRENT;
      }
    }
  })();

  console.log('activeType', activeType);

  return (
    <>
      {loading ? <LoaderComponent /> : null}
      <Header showSearch={showSearch} setShowSearch={setShowSearch} fixed />
      <main style={{ paddingTop: px(60), background: 'none' }}>
        <BlueBackground />
        <div
          className=""
          style={{
            paddingRight: px(15),
            paddingLeft: px(15),
            paddingBottom: px(20),
          }}
        >
          <div
            style={{
              marginTop: px(15.5),
              marginBottom: px(16),
              height: px(30),
              display: 'grid',
              gridTemplateColumns: '42px minmax(0,1fr) 42px',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                justifySelf: 'flex-start',
                marginBottom: px(ReservationStatus.START ? -4 : 0),
                marginLeft: px(ReservationStatus.START ? -8 : 0),
              }}
            >
              <Icon
                viewBox="0 0 42 60"
                type={headerIcon}
                width={px(ReservationStatus.START ? 42 : 32)}
                style={{
                  ...(status === ReservationStatus.COMPLETE
                    ? { transform: 'rotate(-156deg)' }
                    : {}),
                  marginBottom: px(-10),
                }}
                height={px(42)}
                onClick={navigateToBookingMenu}
              />
            </div>
            <p
              aria-hidden
              style={{
                justifySelf: 'center',

                fontSize: px(20),
                lineHeight: px(27),
                fontWeight: 400,
                color: '#0A84FE',
              }}
              onClick={navigateToTicketPage}
            >
              {reservationFromId?.id}
            </p>
            <div
              style={{
                justifySelf: 'flex-end',
              }}
            >
              <Icon
                type={TypesIcon.LISTBOOKINGICON}
                viewBox="0 0 30 30"
                width={px(30)}
                height={px(30)}
                onClick={navigateToBookingReservations}
              />
            </div>
          </div>

          <div style={{ marginBottom: px(29) }}>
            {zonedEndDate ? (
              <Clock
                circle
                single
                status={status}
                hourOvertimePayment={checkoutPenalty}
                zonedEndTime={zonedEndDate.toISOString()}
                reservations={[
                  {
                    penaltyPaymentDate,
                    overtimePeriod: reservationOvertimePeriod,
                    gothicPeriod: reservationGothicPeriod,
                    endDate: actualEndDate,
                    id: ticketId,
                    startDate,
                    objectCheckoutTimeLimit: CheckoutTime[checkoutTimeLimit],
                    timeZone,
                    checkoutDelayTime,
                    penalty,
                  },
                ]}
              />
            ) : (
              <div>
                <Clock single />
              </div>
            )}
          </div>
          <div className="flex justify-between" style={{ marginBottom: px(29) }}>
            <ReservationStatusCard reserve={reservationFromId} />
            <GuestCard guest={guest} reserve={reservationFromId} />
          </div>
          {((status === ReservationStatus.CONFIRMED &&
            zonedStartDate &&
            zonedToday > zonedStartDate) ||
            status === ReservationStatus.START) && (
            <Button
              style={{
                width: '100%',
                marginBottom: px(20),
                marginTop: px(-9),
              }}
              height={60}
              fontSize={20}
              lineHeight={26}
              borderRadius={0}
              onClick={() => {
                if (activeType) {
                  setShowCloseBooking(true);
                } else {
                  setShowAlert(true);
                }
              }}
            >
              Закрыть Бронь
            </Button>
          )}
          {status === ReservationStatus.COMPLETE &&
            penalty &&
            !isObjectOwner &&
            !penaltyPaymentDate && (
              <Button
                style={{
                  width: '100%',
                  marginBottom: px(20),
                  marginTop: px(-9),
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
          {status === ReservationStatus.COMPLETE &&
            penalty &&
            isObjectOwner &&
            !penaltyPaymentDate && (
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
                  cancelPenalty(ticketId)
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
        <section
          style={{
            marginBottom: isCheckedIn ? px(20) : px(60),
          }}
          className="home__ad home__ad--2"
        >
          <div className="container">
            <Link to="/" target="_blank" className="pointer-events-none">
              <img src={ad7Image} className="home__ad-image" alt="home-ad-2" />
            </Link>
          </div>
        </section>
        {isCheckedIn && <ReservationFeatureList />}

        {showAlert && (
          <CustomAlert
            onClickButtonSubmit={() => {
              if (activeType) {
                completeReservation(ticketId, { isWithoutPenalty })
                  .then(() => updateBookingFunc())
                  .catch(error => console.error(error))
                  .finally(() => setShowAlert(false));
              } else {
                completeReservation(ticketId)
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
