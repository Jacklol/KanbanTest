import { cancelPenalty, completeReservation, surchargeReservation } from '@api/booking';
import { Checkbox, CustomAlert, Header, LoaderComponent } from '@components';
import { TypesIcon } from '@types/TypesIcon';
import moment from 'moment';
import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router';

import { Button, Icon, Modal } from '../../../shared';
import { px } from '../../../utils';
import { CheckoutTime, ReservationStatus } from '../../constants/types';
import { useBooking } from '../../hooks';
import { Clock } from '../../shared/clock/clock';
import { GuestCard } from '../../shared/guest-card';
import { ReservationStatusCard } from '../../shared/reservation-status-card/reservation-status-card';

const wh100d = '100dvw 100dvh';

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

  const [guest, setGuest] = useState();
  const [reserve, setReserve] = useState();

  const currentTime = new Date();
  const startTime = useMemo(
    () => new Date(moment(reserve?.startDate).subtract(3, 'hours')),
    [reserve?.startDate],
  );
  const endTime = new Date(moment(reserve?.endDate).subtract(3, 'hours'));

  const hoursUntil = useMemo(
    () => Math.floor((startTime - currentTime) / (1000 * 60 * 60)),
    [startTime, currentTime],
  );

  const computedGothicPeriod = useMemo(() => {
    if (reservationFromId?.completeDate && !reservationFromId?.isPenalty) {
      const date = new Date(
        `${reservationFromId?.completeDate?.slice(0, 10)}T${reservationFromId?.completeDate?.slice(11)}.000000Z`,
      );

      if (date - new Date(moment(reservationFromId?.endDate).subtract(3, 'hours')) < 0) return -1;
      return Math.floor(
        (date - new Date(moment(reservationFromId?.endDate).subtract(3, 'hours'))) / (1000 * 60),
      );
    }
    return 0;
  }, [JSON.stringify(reservationFromId)]);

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

  const endDate = useMemo(
    () =>
      reservationFromId?.status === ReservationStatus.COMPLETE &&
      new Date(reservationFromId?.completeDate) <
        new Date(moment(reservationFromId?.endDate).subtract(3, 'hours'))
        ? new Date(reservationFromId?.completeDate)
        : new Date(moment(reservationFromId?.endDate).subtract(3, 'hours')),
    [reservationFromId?.completeDate, reservationFromId?.endDate, reservationFromId?.status],
  );

  useEffect(() => {
    setGuest(reservationFromId?.user);
    setReserve(reservationFromId);
  }, [JSON.stringify(reservationFromId)]);

  console.log(endDate);
  console.log(moment(reservationFromId?.endDate).subtract(3, 'hours').toISOString());
  

  return (
    <>
      {loading === true ? <LoaderComponent /> : null}
      <Header showSearch={showSearch} setShowSearch={setShowSearch} fixed />
      <main style={{ paddingTop: px(60), background: 'none' }}>
        <div
          style={{
            position: 'fixed',
            width: px(320),
            height: '100dvh',
            backgroundImage: `linear-gradient(to right, black, #13125E)`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: wh100d,
            zIndex: -1,
          }}
        />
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
                date={currentTime}
                single
                status={reservationFromId?.status}
                hourOvertimePayment={reservationFromId?.priceRate?.checkoutPenalty}
                endTime={moment(reservationFromId?.endDate).subtract(3, 'hours').toISOString()}
                reservations={[
                  {
                    penaltyPaymentDate: reservationFromId?.penaltyPaymentDate,
                    overtimePeriod:
                      reservationFromId?.status === ReservationStatus.COMPLETE
                        ? reservationFromId.isPenalty
                          ? (reservationFromId.penalty /
                              reservationFromId.priceRate.checkoutPenalty) *
                            CheckoutTime[reservationFromId?.priceRate?.checkoutTimeLimit]
                          : 0
                        : CheckoutTime[reservationFromId?.priceRate?.checkoutTimeLimit],
                    gothicPeriod:
                      computedGothicPeriod > 0 &&
                      computedGothicPeriod <
                        CheckoutTime[
                          reservationFromId?.sections[0]?.section_allowance.prefDeparture
                        ]
                        ? computedGothicPeriod
                        : computedGothicPeriod < 0
                          ? 0
                          : CheckoutTime[
                              reservationFromId?.sections[0]?.section_allowance.prefDeparture
                            ],
                    endDate,
                    id: reservationFromId?.id,
                    startDate: new Date(
                      moment(reservationFromId?.startDate).subtract(3, 'hours').toISOString(),
                    ),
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
          {((reserve?.status === ReservationStatus.CONFIRMED && hoursUntil < 0) ||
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
                  currentTime - endTime <
                    CheckoutTime[reservationFromId?.sections[0].section_allowance.prefDeparture] *
                      60_000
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
