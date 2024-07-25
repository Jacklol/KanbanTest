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
export const BookingMenu = () => {
  const navigate = useNavigate();
  const {
    setData: setBooking,
    data: { reservations, user, activeType, object },
  } = useBooking();

  useEffect(() => {
    console.log('reservations', reservations);
    console.log('user', user);
    console.log('activeType', activeType);
  });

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
            <button type="button">
              <Icon
                type={TypesIcon.LIST_FOR_BOOKING}
                viewBox="0 0 30 30"
                width={px(30)}
                height={px(30)}
              />
            </button>
          </div>
          <div className="relative">
            <div
              className="absolute"
              style={{
                zIndex: -1,
              }}
            >
              <ClockFace />
              <img
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform"
                style={{
                  width: px(224),
                  height: px(224),
                }}
                src={clockCircleImage}
                alt="clock-circle"
              />
            </div>
            <div
              className="flex justify-center"
              style={{
                width: '100%',
                paddingTop: px(85),
              }}
            >
              <div
                style={{
                  width: px(150),
                  height: px(115),
                }}
              >
                <div
                  className="flex justify-between"
                  style={{
                    marginBottom: px(22),
                    zIndex: 10,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setBooking({
                        reservationStatus: ReservationStatusForMenu.UPCOMING,
                      });
                      moveToReservationsPage();
                    }}
                  >
                    <Icon
                      type={TypesIcon.BOOKING_CHEARE}
                      viewBox="0 0 42.74 47.13"
                      width={px(42.74)}
                      height={px(47.13)}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBooking({
                        reservationStatus: ReservationStatusForMenu.CURRENT,
                      });
                      moveToReservationsPage();
                    }}
                  >
                    <div style={{ marginTop: -18 }}>
                      <Icon
                        type={TypesIcon.BOOKING_CHEARE_WT_MAN}
                        viewBox="0 0 50.27 64.71"
                        width={px(50.27)}
                        height={px(64.71)}
                      />
                    </div>
                  </button>
                </div>
                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setBooking({
                        reservationStatus: ReservationStatusForMenu.PAST,
                      });
                      moveToReservationsPage();
                    }}
                  >
                    <Icon
                      type={TypesIcon.BOOKING_CHEARE_ROTATE}
                      viewBox="0 0 58 43"
                      width={px(58)}
                      height={px(43)}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      /**
                       * CANCELLED or REJECTED on next page in filter
                       */
                      setBooking({
                        reservationStatus: ReservationStatusForMenu.CANCELLED,
                      });
                      moveToReservationsPage();
                    }}
                    style={{
                      paddingRight: px(20),
                    }}
                  >
                    <Icon
                      type={TypesIcon.BOOKING_PULSE}
                      viewBox="0 0 19.74 47.13"
                      width={px(19.74)}
                      height={px(47.13)}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <section className="home__ad home__ad--2">
          <div className="container ">
            <Link to="/" target="_blank" className="pointer-events-none">
              <img src={ad7Image} className="home__ad-image" alt="home-ad-2" />
            </Link>
          </div>
        </section>
      </DraggableModal>
      {/*<ReservationListModal show />*/}
    </main>
  );
};
export default BookingMenu;
