import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { px } from '@utils';
import { DraggableModal } from '../../../shared/modal';
import { ClosePopupLine } from '@assets/svgs/close-popup-line';
import { Icon } from '@/new-architecture/shared';
import TypesIcon from '@types/TypesIcon';
import { ClockFace } from '@/new-architecture/booking/shared/clock/components';
import clockCircleImage from '@/new-architecture/booking/shared/clock/assets/clock-circle.png';
import ad7Image from '@assets/images/ads/7.png';
import { useBooking } from '@/new-architecture/booking/hooks';
import { ReservationStatusForMenu } from '@/new-architecture/booking/constants/types';

export const BookingMenu = () => {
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

  const moveToCurrentReservationsPage = () => {
    if (activeType) {
      navigate(`/booking/${object?.id}/current-reservations`);
    }

    if (!activeType) {
      navigate('/booking/current-reservations');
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
            paddingBottom: px(118),
            paddingLeft: px(15),
          }}
        >
          <div
            className="relative flex justify-center opacity-50"
            style={{
              top: px(10),
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="4" viewBox="0 0 30 4">
              <line
                id="Линия_141"
                data-name="Линия 141"
                x2="30"
                transform="translate(0 2)"
                fill="none"
                stroke="white"
                strokeWidth="4"
                opacity="0.298"
              />
            </svg>
          </div>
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
                    zIndex: 10,
                  }}
                >
                  <button
                    className="relative"
                    type="button"
                    onClick={() => {
                      setBooking({
                        reservationStatus: ReservationStatusForMenu.UPCOMING,
                      });
                      moveToReservationsPage();
                    }}
                  >
                    <div
                      className="absolute"
                      style={{
                        top: 0,
                        left: px(16),
                      }}
                    >
                      <Icon
                        type={TypesIcon.BOOKING_CHEARE}
                        viewBox="0 0 42.74 47.13"
                        width={px(42.74)}
                        height={px(47.13)}
                      />
                    </div>
                  </button>
                  <button
                    className="relative"
                    type="button"
                    style={{
                      width: px(51),
                      height: px(65),
                    }}
                    onClick={() => {
                      setBooking({
                        reservationStatus: ReservationStatusForMenu.CURRENT,
                      });
                      moveToCurrentReservationsPage();
                    }}
                  >
                    <div
                      className="absolute"
                      style={{
                        top: px(-17),
                        left: px(-8),
                      }}
                    >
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
                    className="relative"
                    type="button"
                    style={{
                      width: px(51),
                      height: px(65),
                    }}
                    onClick={() => {
                      setBooking({
                        reservationStatus: ReservationStatusForMenu.PAST,
                      });
                      moveToReservationsPage();
                    }}
                  >
                    <div
                      className="absolute"
                      style={{
                        top: px(7),
                        left: px(1),
                      }}
                    >
                      <Icon
                        type={TypesIcon.BOOKING_CHEARE_ROTATE}
                        viewBox="0 0 58 43"
                        width={px(58)}
                        height={px(43)}
                      />
                    </div>
                  </button>
                  <button
                    className="relative"
                    type="button"
                    style={{
                      width: px(51),
                      height: px(65),
                    }}
                    onClick={() => {
                      /**
                       * CANCELLED or REJECTED on next page in filter
                       */
                      setBooking({
                        reservationStatus: ReservationStatusForMenu.CANCELLED,
                      });
                      moveToReservationsPage();
                    }}
                  >
                    <div
                      className="absolute"
                      style={{
                        top: px(6),
                        left: px(6),
                      }}
                    >
                      <Icon
                        type={TypesIcon.BOOKING_PULSE}
                        viewBox="0 0 19.74 47.13"
                        width={px(19.74)}
                        height={px(47.13)}
                      />
                    </div>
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
    </main>
  );
};
export default BookingMenu;
