import React, { useCallback, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { px } from '@utils';
import { DraggableModal } from '../../../shared/modal';
import { ClosePopupLine } from '@assets/svgs/close-popup-line';
import { Icon } from '@/new-architecture/shared';
import TypesIcon from '@types/TypesIcon';
import ad7Image from '@assets/images/ads/7.png';
import { useBooking } from '@/new-architecture/booking/hooks';
import { Calendar } from '@/new-architecture/booking/shared/calendar';
import { Clock } from '@/new-architecture/booking/shared/clock';
import testAvatarImage from '@/new-architecture/booking/shared/clock/assets/test-avatar.jpg';
import { OpportunityFeed } from '../../shared/opportunity-feed/opportunity-feed';
export const CurrentReservations = () => {
  const {
    setData: setBooking,
    data: { activeType, object, user },
  } = useBooking();
  const [calendarData, setCalendarData] = useState({ startDate: null, endDate: null });
  const navigate = useNavigate();
  const isUserOwnerObject = object ? object?.createdById === user?.id : activeType;
  const [controller, setController] = useState(null);

  const moveToReservationsPage = () => {
    if (activeType) {
      navigate(`/booking/${object?.id}/reservations`);
    }

    if (!activeType) {
      navigate('/booking/reservations');
    }
  };

  const [reservations, date] = useMemo(
    () => [
      [
        {
          id: 1,
          startDate: new Date(2024, 5, 26, 1),
          endDate: new Date(2024, 5, 26, 11),
          // avatar: testAvatarImage,
          name: 'Test',
          gothicPeriod: 120,
          overtimePeriod: 120,
        },
        {
          id: 2,
          startDate: new Date(2024, 5, 26, 8),
          endDate: new Date(2024, 5, 26, 13),
          name: 'Test',
          avatar: testAvatarImage,
        },
      ],
      new Date(2024, 5, 26),
    ],
    [],
  );

  const handlePinClick = useCallback(pin => {
    console.log('RESERVATIONS CLICKED', pin.reservations);
    // TODO: remove mock data, change pathc to booking/reservation/${1970}
    navigate(`/booking/${1725}/reservation/${1970}`);
  }, []);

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
            height: '100dvh',
            overflowY: 'scroll',
          }}
        >
          <div
            style={{
              paddingRight: px(15),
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
            <Clock
              date={date}
              single={false}
              hourOvertimePayment={700}
              reservations={reservations}
              onPinClick={handlePinClick}
            />
            <Calendar
              value={calendarData}
              ownerView={isUserOwnerObject}
              onController={setController}
              startTime={null}
              endTime={null}
              onChange={value => {
                setCalendarData(value);
              }}
              horizontal
              multiple={false}
            />
          </div>
          <section className="home__ad home__ad--2">
            <div className="container ">
              <Link to="/" target="_blank" className="pointer-events-none">
                <img src={ad7Image} className="home__ad-image" alt="home-ad-2" />
              </Link>
            </div>
          </section>
          <OpportunityFeed />
        </div>
      </DraggableModal>
    </main>
  );
};
export default CurrentReservations;
