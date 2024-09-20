import ad7Image from '@assets/images/ads/7.png';
import { ClosePopupLine } from '@assets/svgs/close-popup-line';
import { COLORS } from '@colors';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import { isArray } from 'lodash';
import moment from 'moment/moment';
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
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
import {
  AlcoveIcon,
  AwningIcon,
  BathIcon,
  CageIcon,
  CanopyIcon,
  CottageIcon,
  DinghyIcon,
  FishingRodIcon,
  FishMatIcon,
  FloatIcon,
  FreeZoneIcon,
  GrillIcon,
  HotelIcon,
  HouseIcon,
  IceIcon,
  InstructorIcon,
  LandingNetIcon,
  LureIcon,
  ShoreIcon,
  SpinningIcon,
} from '@/new-architecture/profile/offers/components/fishing-menu/components/sector/icons';
import { BoatIcon } from '@/new-architecture/profile/offers/components/fishing-menu/components/sector/icons/boat';
import { Icon } from '@/new-architecture/shared';

import { DraggableModal } from '../../../shared/modal';
import { BlueBackground } from '../../shared/blue-background/blue-background';
import { OpportunityFeed } from '../../shared/opportunity-feed/opportunity-feed';

export const CurrentReservations = () => {
  const {
    data: { activeType, object, user, reservationStatus, reservations, objectReservations },
    setData: setBooking,
  } = useBooking();

  const [calendarData, setCalendarData] = useState({ startDate: null, endDate: null });
  const navigate = useNavigate();

  const isUserOwnerObject = object ? object?.createdById === user?.id : activeType;
  const [controller, setController] = useState(null);
  const currentTime = new Date();

  useLayoutEffect(() => {
    if (!reservationStatus) {
      setBooking({
        reservationStatus: localStorage.getItem('reservation_status'),
      });
    }
  }, [reservationStatus]);

  useLayoutEffect(() => {
    if (reservationStatus) {
      localStorage.setItem('reservation_status', reservationStatus);
    }
  }, [reservationStatus]);

  useLayoutEffect(() => {
    setTimeout(() => {
      setCalendarData({
        endDate: new Date(),
        startDate: new Date(),
      });
    }, 1000);
  }, []);

  const moveToReservationsPage = () => {
    if (activeType) {
      navigate(`/booking/${object?.id}/reservations`);
    }

    if (!activeType) {
      navigate('/booking/reservations');
    }
  };

  const formattedReservations = useMemo(() => {
    // eslint-disable-next-line sonarjs/no-unused-collection

    const reservationsFound = isUserOwnerObject ? objectReservations?.data : reservations;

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
          isFound = isFound && ReservationStatus.CONFIRMED && new Date(item.startDate) > new Date();
        }

        if (reservationStatus === ReservationStatusForMenu.CURRENT) {
          isFound =
            isFound &&
            (item?.status === ReservationStatus.START ||
              (item?.status === ReservationStatus.CONFIRMED &&
                new Date(item.startDate) < new Date() &&
                new Date(item.endDate) > new Date()));
        }

        if (calendarData?.startDate && calendarData?.endDate) {
          isFound =
            isFound &&
            new Date(item.startDate) >= new Date(calendarData?.startDate) &&
            new Date(item.startDate) <= new Date(calendarData.endDate);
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
  }, [reservations, objectReservations, calendarData, isUserOwnerObject, reservationStatus]);

  const isToShowOpportunityFeed = formattedReservations?.length > 0 || isUserOwnerObject === true;

  const handlePinClick = useCallback(pin => {
    const {
      id,
      sector: {
        location: { eventId },
      },
    } = pin.reservations[0] ?? {};

    navigate(`/booking/${eventId}/reservation/${id}`);
  }, []);

  const onClickChair = () => {
    if (object?.id !== undefined && object?.id !== null) {
      navigate(`/booking/${object?.id}/menu`);
      return;
    }

    if (object?.id === undefined || object?.id === null) {
      navigate(`/booking/menu`);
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
              date={
                calendarData?.startDate ? new Date(calendarData?.startDate.toString()) : currentTime
              }
              single={false}
              hourOvertimePayment={700}
              reservations={formattedReservations}
              onPinClick={handlePinClick}
            />
            <Calendar
              isStartMove
              monthsBackward={1}
              monthsUpForward={24}
              isPreviousDates
              value={calendarData}
              ownerView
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

          {isUserOwnerObject === true ? <OpportunityFeed /> : null}
        </div>
      </DraggableModal>
    </main>
  );
};
export default CurrentReservations;
