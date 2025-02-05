import ad7Image from '@assets/images/ads/7.png';
import { ClosePopupLine } from '@assets/svgs/close-popup-line';
import { COLORS } from '@colors';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import { areIntervalsOverlapping, endOfDay, startOfDay } from 'date-fns';
import moment from 'moment/moment';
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
import { OpportunityFeed } from '../../shared/opportunity-feed/opportunity-feed';

export const CurrentReservations = () => {
  const {
    data: { activeType, object, user, reservationStatus, reservations, objectReservations },
    setData: setBooking,
  } = useBooking();

  const navigate = useNavigate();
  const [controller, setController] = useState(null);

  const isUserOwnerObject = object ? object?.createdById === user?.id : activeType;
  const today = useMemo(() => new Date(), []);

  useEffect(() => {
    if (reservationStatus) {
      localStorage.setItem('reservation_status', reservationStatus);
    } else {
      const storedStatus = localStorage.getItem('reservation_status');
      if (storedStatus) {
        setBooking({ reservationStatus: storedStatus });
      }
    }
  }, [reservationStatus, setBooking]);

  const moveToReservationsPage = useCallback(() => {
    if (activeType) {
      navigate(`/booking/${object?.id}/reservations`);
    } else {
      navigate('/booking/reservations');
    }
  }, [activeType, navigate, object?.id]);

  // !REMOVE костыль с юзером

  const formattedReservations = useMemo(() => {
    const reservationsFound = isUserOwnerObject
      ? objectReservations?.data.map(reservation => ({ ...reservation, user }))
      : reservations;
    const filteredReservations = reservationsFound?.filter(item => {
      let isFound = false;
      if (
        item?.status !== ReservationStatus.PENDING &&
        item?.type !== ReservetionsTypes.PAUSE &&
        item?.type !== ReservetionsTypes.SPORT
      ) {
        isFound = true;

        if (
          reservationStatus === ReservationStatusForMenu.CANCELLED ||
          reservationStatus === ReservationStatusForMenu.REJECTED
        ) {
          isFound =
            isFound &&
            (item?.status === ReservationStatus.CANCELLED ||
              item?.status === ReservationStatus.REJECTED);
        }

        if (reservationStatus === ReservationStatusForMenu.PAST) {
          isFound = isFound && item?.status === ReservationStatus.COMPLETE;
        }

        if (reservationStatus === ReservationStatusForMenu.UPCOMING) {
          isFound =
            isFound &&
            item?.status === ReservationStatus.CONFIRMED &&
            new Date(item.startDate) > today;
        }

        if (reservationStatus === ReservationStatusForMenu.CURRENT) {
          if (
            item?.status !== ReservationStatus.START &&
            item?.status !== ReservationStatus.CONFIRMED
          ) {
            return false;
          }
          const startOfToday = startOfDay(today);
          const endOfToday = endOfDay(today);

          return areIntervalsOverlapping(
            { start: item.startDate, end: item.endDate },
            { start: startOfToday, end: endOfToday },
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
        priceRate,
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
        startDate: new Date(moment(startDate.toString()).subtract(3, 'hours')),
        endDate: new Date(moment(endDate.toString()).subtract(3, 'hours')),
        avatar: avatar?.url ? `${import.meta.env.VITE_REACT_APP_STATIC_URL}${avatar?.url}` : null,
        name,
        location: `${country} ${town}`,
        sector: sections[0],
        overtimePeriod:
          item?.status === ReservetionsTypes.COMPLETE
            ? (penalty / priceRate.checkoutPenalty) * CheckoutTime[priceRate?.checkoutTimeLimit]
            : CheckoutTime[priceRate?.checkoutTimeLimit],
        gothicPeriod: CheckoutTime[sections[0].section_allowance.prefDeparture],
      };
    });
  }, [reservations, objectReservations, isUserOwnerObject, reservationStatus, today]);

  const handlePinClick = useCallback(
    pin => {
      const isDifficultPin = pin.reservations.length > 1;

      if (isDifficultPin) {
        console.log(pin);

        const groupedByPinReservations = reservations.filter(reservation =>
          pin.reservations.some(pinReservation => pinReservation.id === reservation.id),
        );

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
        navigate(`/booking/${eventId}/reservation/${id}`);
      }
    },
    [moveToReservationsPage, navigate, setBooking],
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
            style={{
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
              style={{ paddingTop: px(14), marginBottom: px(14) }}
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
              date={today}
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
            />
          </div>
          <section className="home__ad home__ad--2">
            <div className="container">
              <Link to="/" target="_blank" className="pointer-events-none">
                <img src={ad7Image} className="home__ad-image" alt="home-ad-2" />
              </Link>
            </div>
          </section>

          {isUserOwnerObject === true ? <OpportunityFeed /> : null}
        </div>
      </DraggableModal>
    </main>
  );
};
export default CurrentReservations;
