import bgBlueGrad from '@assets/images/bg-blue-grad.png';
import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router';

import { getReservation } from '../../../../api/booking';
import { Header } from '../../../../components';
import { TypesIcon } from '../../../../types/TypesIcon';
import { Button, Icon } from '../../../shared';
import { px } from '../../../utils';
import { useBooking } from '../../hooks';
import { Clock } from '../../shared/clock/clock';
import { GuestCard } from '../../shared/guest-card';
import { ReservationStatusCard } from '../../shared/reservation-status-card/reservation-status-card';

export const ReservationPage = () => {
  const { id, ticketId } = useParams();
  const navigate = useNavigate();
  const {
    data: { reservationFromId, user },
  } = useBooking();

  console.log('USER__', user);

  const [guest, setGuest] = useState();
  const [reserve, setReserve] = useState();

  useEffect(() => {
    setGuest(reservationFromId?.user);
    setReserve(reservationFromId);
  }, [JSON.stringify(reservationFromId)]);

  return (
    <>
      <Header />
      <main
        style={{
          backgroundImage: `url(${bgBlueGrad})`,
        }}
      >
        <div className="container">
          <div
            className="flex items-center justify-between"
            style={{ paddingTop: px(15), paddingBottom: px(6.6) }}
          >
            <div style={{ opacity: 0.5 }}>
              <Icon
                viewBox="0 0 25 27"
                width={px(29.4)}
                height={px(32.42)}
                type={TypesIcon.CHAIR}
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
              onClick={() => {
                navigate(`/booking/${id}/bookable-object/ticket/${ticketId}`);
              }}
            >
              {reservationFromId?.id}
            </p>
            <div>
              <Icon
                viewBox="0 0 30 30"
                width={px(30)}
                height={px(30)}
                type={TypesIcon.LISTBOOKINGICON}
              />
            </div>
          </div>

          <div style={{ marginBottom: px(28) }}>
            <Clock
              date={[
                {
                  endDate: new Date('2024-07-17T06:00:00.000000Z'),
                  id: 1885,
                  startDate: new Date('2024-07-17T05:00:00.000000Z'),
                },
              ]}
              single
              hourOvertimePayment={700}
              reservations={[
                {
                  endDate: new Date('2024-07-17T06:00:00.000000Z'),
                  id: 1885,
                  startDate: new Date('2024-07-17T05:00:00.000000Z'),
                },
              ]}
              // onPinClick={handlePinClick}
            />
          </div>
          <div className="flex justify-between" style={{ marginBottom: px(40) }}>
            <ReservationStatusCard reserve={reserve} />
            <GuestCard guest={guest} />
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
          >
            Закрыть Бронь
          </Button>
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
      </main>
    </>
  );
};
export default ReservationPage;
