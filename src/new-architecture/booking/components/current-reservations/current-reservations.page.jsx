import ad7Image from '@assets/images/ads/7.png';
import { ClosePopupLine } from '@assets/svgs/close-popup-line';
import { COLORS } from '@colors';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import { areIntervalsOverlapping, endOfDay, startOfDay } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
  CheckoutTime,
  PlaceTypes,
  ReservationStatus,
  ReservationStatusForMenu,
  ReservetionsTypes,
} from '@/new-architecture/booking/constants/types';
import { useBooking } from '@/new-architecture/booking/hooks';
import { Calendar } from '@/new-architecture/booking/shared/calendar';
import { Clock } from '@/new-architecture/booking/shared/clock';
import { IconMode } from '@/new-architecture/booking/shared/icon-mode';
import { Icon } from '@/new-architecture/shared';

import { DraggableModal } from '../../../shared/modal';
import { BlueBackground } from '../../shared/blue-background/blue-background';
import ReservationFeatureList from '../reservation-feature-list/reservation-feature-list';

export const CurrentReservations = () => {
  const {
    data: {
      activeType,
      object,
      user,
      reservationStatus: storedReservationStatus,
      reservations,
      objectReservations,
    },
    setData: setBooking,
  } = useBooking();

  const ISOToZonedTime = (date, timeZone) =>
    timeZone ? toZonedTime(date, timeZone) : new Date(date);

  const navigate = useNavigate();
  const [controller, setController] = useState(null);

  const isUserOwnerObject = object ? object?.createdById === user?.id : activeType;
  const today = useMemo(() => new Date(), []);
  const reservationsFound = isUserOwnerObject ? objectReservations?.data : reservations;

  useEffect(() => {
    if (storedReservationStatus) {
      localStorage.setItem('reservation_status', storedReservationStatus);
    } else {
      const storedStatus = localStorage.getItem('reservation_status');

      if (storedStatus) {
        setBooking({ reservationStatus: storedStatus });
      }
    }
  }, [storedReservationStatus, setBooking]);

  const moveToReservationsPage = useCallback(() => {
    if (activeType) {
      navigate(`/booking/${object?.id}/reservations`);
    } else {
      navigate('/booking/reservations');
    }
  }, [activeType, navigate, object?.id, setBooking]);

  const reservationStatus = storedReservationStatus ?? localStorage.getItem('reservation_status');

  const formattedReservations = useMemo(() => {
    const filteredReservations = reservationsFound?.filter(item => {
      let isFound = false;

      const { startDate, endDate, timeZone, status, type } = item;

      const zonedToday = ISOToZonedTime(today, timeZone);
      const zonedStartDate = ISOToZonedTime(startDate, timeZone);
      const zonedEndDate = ISOToZonedTime(endDate, timeZone);
      if (
        status !== ReservationStatus.PENDING &&
        type !== ReservetionsTypes.PAUSE &&
        type !== ReservetionsTypes.SPORT
      ) {
        isFound = true;

        if (
          reservationStatus === ReservationStatusForMenu.CANCELLED ||
          reservationStatus === ReservationStatusForMenu.REJECTED
        ) {
          isFound =
            isFound &&
            (status === ReservationStatus.CANCELLED || status === ReservationStatus.REJECTED);
        }

        if (reservationStatus === ReservationStatusForMenu.PAST) {
          isFound = isFound && status === ReservationStatus.COMPLETE;
        }

        if (reservationStatus === ReservationStatusForMenu.UPCOMING) {
          isFound = isFound && status === ReservationStatus.CONFIRMED && zonedEndDate > zonedToday;
        }

        if (reservationStatus === ReservationStatusForMenu.CURRENT) {
          if (status !== ReservationStatus.START) return false;

          const startOfZonedToday = startOfDay(zonedToday);
          const endOfZonedToday = endOfDay(zonedToday);

          return areIntervalsOverlapping(
            { start: zonedStartDate, end: zonedEndDate },
            { start: startOfZonedToday, end: endOfZonedToday },
          );
        }
      }
      return isFound;
    });

    return filteredReservations?.map(item => {
      const {
        id,
        startDate,
        endDate,
        user: { name, avatar, country, town },
        sections,
        penalty,
        delay,
        priceRate,
        checkoutDelayTime,
        timeZone,
      } = item ?? {};

      const sector = {
        ...sections[0],
        place: sections[0].place?.map(el => el.name),
        type: [...(sections[0]?.place || []), ...(sections[0]?.objects || [])]
          .map(el => PlaceTypes[typeof el === 'string' ? el : el?.name])
          .join(', '),
      };

      sector.icon = <IconMode colorIcon={COLORS.white} sector={sector} />;

      return {
        id,
        startDate,
        endDate,
        avatar: avatar?.url ? `${import.meta.env.VITE_REACT_APP_STATIC_URL}${avatar?.url}` : null,
        name,
        delay,
        location: `${country} ${town}`,
        sector: sections[0],
        overtimePeriod:
          item?.status === ReservetionsTypes.COMPLETE
            ? Number(checkoutDelayTime)
            : CheckoutTime[priceRate?.checkoutTimeLimit],
        gothicPeriod: sections?.[0]?.section_allowance.isPrefDeparture
          ? CheckoutTime[sections?.[0]?.section_allowance.prefDeparture]
          : 0,
        timeZone,
      };
    });
  }, [reservationsFound, today, reservationStatus]);

  console.log('reservationsFound', reservationsFound);

  const handlePinClick = useCallback(
    pin => {
      const isDifficultPin = pin.reservations.length > 1;

      if (isDifficultPin) {
        const groupedByPinReservations = reservationsFound?.filter(reservation =>
          pin.reservations.some(pinReservation => pinReservation.id === reservation.id),
        );
        console.log('pin.reservations', pin.reservations);

        console.log('reservationsFound in func', reservationsFound);

        console.log('groupedByPinReservations', groupedByPinReservations);

        setBooking({
          reservationStatus: ReservationStatusForMenu.CURRENT,
          groupedByPinReservations,
        });
        moveToReservationsPage();
      } else {
        const {
          id,
          sector: {
            location: { eventId },
          },
        } = pin.reservations[0] ?? {};

        setBooking({
          reservationStatus: ReservationStatusForMenu.CURRENT,
        });
        navigate(`/booking/${eventId}/reservation/${id}`);
      }
    },
    [moveToReservationsPage, navigate, reservationsFound, setBooking],
  );

  const onClickChair = () => {
    if (object?.id !== undefined && object?.id !== null) {
      navigate(`/booking/${object?.id}/menu`);
      return;
    }
    navigate(`/booking/menu`);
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
        <div style={{ position: 'relative' }}>
          <ClosePopupLine
            stroke="#FFF"
            isWhite
            style={{
              position: 'fixed',
              top: 0,
              maxWidth: '768px',
              paddingTop: px(10),
              paddingBottom: px(10),
              height: px(0),
              backgroundImage: `linear-gradient(to right, black, #13125E)`,
            }}
          />
          <BlueBackground />
        </div>
        <div style={{ height: '100dvh', overflowY: 'scroll' }}>
          <div style={{ paddingRight: px(15), paddingLeft: px(15) }}>
            <div
              style={{
                marginBottom: px(14),
                marginTop: px(13),
                zIndex: 20_000,
                position: 'relative',
              }}
              className="flex justify-between"
            >
              <button type="button" onClick={onClickChair}>
                <Icon
                  type={TypesIcon.BOOKING_CHEARE_WT_TEXT}
                  viewBox="0 0 29.1 33.31"
                  width={px(29.1)}
                  height={px(33.31)}
                />
              </button>
              <button
                type="button"
                style={{
                  position: 'relative',
                  zIndex: 20_000,
                }}
                onClick={() => {
                  setBooking({ groupedByPinReservations: undefined });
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
              single={false}
              hourOvertimePayment={700}
              reservations={formattedReservations}
              onPinClick={handlePinClick}
            />
            <Calendar
              isDisableSelection
              multiple={false}
              autoScrollToToday
              monthsBackward={1}
              monthsUpForward={24}
              disableReservedDates={false}
              disablePreviousDates={false}
              value={{ startDate: today, endDate: today }}
              ownerView
              onController={setController}
              horizontal
              isOnlyMonthInTitle
            />
          </div>
          <section style={{ marginTop: px(18) }} className="home__ad home__ad--2">
            <div className="container">
              <Link to="/" target="_blank" className="pointer-events-none">
                <img src={ad7Image} className="home__ad-image" alt="home-ad-2" />
              </Link>
            </div>
          </section>

          {isUserOwnerObject && <ReservationFeatureList />}
        </div>
      </DraggableModal>
    </main>
  );
};
export default CurrentReservations;
