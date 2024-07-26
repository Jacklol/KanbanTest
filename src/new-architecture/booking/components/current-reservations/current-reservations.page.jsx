import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { px } from '@utils';
import { DraggableModal } from '../../../shared/modal';
import { ClosePopupLine } from '@assets/svgs/close-popup-line';
import { Icon } from '@/new-architecture/shared';
import TypesIcon from '@types/TypesIcon';
import { ClockFace } from '@/new-architecture/booking/shared/clock/components';
import clockCircleImage from '@/new-architecture/booking/shared/clock/assets/clock-circle.png';
import ad7Image from '@assets/images/ads/7.png';
import ReservationListModal from '../../shared/reservation-list-modal/reservation-list-modal';
import ReservationList from '../../shared/reservation-list/reservation-list';
import { useBooking } from '@/new-architecture/booking/hooks';
import {
  ReservationStatus,
  ReservationStatusForMenu,
} from '@/new-architecture/booking/constants/types';
export const CurrentReservations = () => {
  const navigate = useNavigate();
  const {
    setData: setBooking,
    data: { activeType, object },
  } = useBooking();

  const moveToReservationsPage = () => {
    if (activeType) {
      navigate(`/booking/${object?.id}/reservations`);
    }

    if (!activeType) {
      navigate('/booking/reservations');
    }
  };

  return (
    <main style={{ background: 'none' }}>
      <DraggableModal
        show
        isShowClosePopupLine={false}
        onClose={() => {
          navigate('/user-account');
        }}
      >
        <div
          style={{
            position: 'relative',
          }}
        >
          <ClosePopupLine
            style={{
              paddingTop: px(10),
              paddingBottom: px(10),
              height: px(0),
            }}
          />
          <div
            style={{
              position: 'fixed',
              width: px(320),
              height: '100dvh',
              backgroundImage: `linear-gradient(to right, black, #13125E)`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: '100dvw 100dvh',
              zIndex: -1,
            }}
          />
        </div>
        <div
          style={{
            paddingRight: px(15),
            paddingBottom: px(130),
            paddingLeft: px(15),
          }}
        >
          <div
            style={{
              paddingTop: px(14),
              marginBottom: px(14),
            }}
            className="flex justify-between"
          >
            <button type="button">
              <Icon
                type={TypesIcon.BOOKING_CHEARE_WT_TEXT}
                viewBox="0 0 29.1 33.31"
                width={px(29.1)}
                height={px(33.31)}
              />
            </button>
            <button
              type="button"
              onClick={() => {
                moveToReservationsPage();
              }}
            >
              <Icon
                type={TypesIcon.LIST_FOR_BOOKING}
                viewBox="0 0 30 30"
                width={px(30)}
                height={px(30)}
              />
            </button>
          </div>
          {/*TODO: content heare*/}
        </div>
        <section className="home__ad home__ad--2">
          <div className="container ">
            <Link to="/" target="_blank" className="pointer-events-none">
              <img src={ad7Image} className="home__ad-image" alt="home-ad-2" />
            </Link>
          </div>
        </section>
      </DraggableModal>
    </main>
  );
};
export default CurrentReservations;
