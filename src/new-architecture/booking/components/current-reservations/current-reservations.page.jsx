import React, { useCallback, useMemo, useState } from 'react';
import { format, parseISO, addHours } from 'date-fns';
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
import {
  CheckoutTime,
  PlaceTypes,
  ReservationStatus,
  ReservationStatusForMenu,
  ReservetionsTypes,
} from '@/new-architecture/booking/constants/types';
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
import { isArray } from 'lodash';
import moment from 'moment';
export const CurrentReservations = () => {
  const {
    setData: setBooking,
    data: { activeType, object, user, reservationStatus, reservations, objectReservations },
  } = useBooking();
  const [calendarData, setCalendarData] = useState({ startDate: null, endDate: null });
  const navigate = useNavigate();
  const isUserOwnerObject = object ? object?.createdById === user?.id : activeType;
  const [controller, setController] = useState(null);
  const currentTime = new Date();
  const moveToReservationsPage = () => {
    if (activeType) {
      navigate(`/booking/${object?.id}/reservations`);
    }

    if (!activeType) {
      navigate('/booking/reservations');
    }
  };
  const iconMode = useCallback((colorIcon, sector) => {
    return sector?.place?.includes?.('free') ? (
      <FreeZoneIcon
        style={{
          height: px(47),
          width: px(39),
          color: colorIcon,
        }}
      />
    ) : sector?.place?.includes?.('winterFromIce') ? (
      <IceIcon
        style={{
          width: px(35),
          height: px(32),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('boat') || sector?.services?.includes?.('myBoat') ? (
      <DinghyIcon
        style={{
          width: px(53),
          height: px(43),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('dinghy') || sector?.services?.includes?.('myDinghy') ? (
      <BoatIcon
        style={{
          width: px(57),
          height: px(25),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('fishMat') ? (
      <FishMatIcon
        style={{
          width: px(41),
          height: px(27),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('fishingRod') ? (
      <FishingRodIcon
        style={{
          width: px(33),
          height: px(41),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('spinning') ? (
      <SpinningIcon
        style={{
          width: px(30),
          height: px(31),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('landingNet') ? (
      <LandingNetIcon
        style={{
          width: px(47),
          height: px(47),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('cage') ? (
      <CageIcon
        style={{
          width: px(57),
          height: px(36),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('float') ? (
      <FloatIcon
        style={{
          width: px(39),
          height: px(37),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('instructor') ? (
      <InstructorIcon
        style={{
          width: px(54),
          height: px(37),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.includes?.('grill') ? (
      <GrillIcon
        style={{
          width: px(31),
          height: px(32),
          color: colorIcon,
        }}
      />
    ) : sector?.watersideObject?.includes?.('cottage') ? (
      <CottageIcon
        style={{
          width: px(40),
          height: px(27),
          color: colorIcon,
        }}
      />
    ) : sector?.watersideObject?.includes?.('bath') ? (
      <BathIcon
        style={{
          height: px(33),
          width: px(36),
          color: colorIcon,
        }}
      />
    ) : sector?.watersideObject?.includes?.('safari') ? (
      <AwningIcon
        style={{
          width: px(33),
          height: px(28),
          color: colorIcon,
        }}
      />
    ) : sector?.watersideObject?.includes?.('house') ||
      sector?.watersideObject?.includes?.('ecoHouse') ||
      sector?.watersideObject?.includes?.('trailer') ? (
      <HouseIcon
        style={{
          height: px(31),
          width: px(27),
          color: colorIcon,
        }}
      />
    ) : sector?.watersideObject?.includes?.('alcove') ? (
      <AlcoveIcon
        style={{
          height: px(27),
          width: px(35),
          color: colorIcon,
        }}
      />
    ) : sector?.watersideObject?.includes?.('tent') ? (
      <CanopyIcon
        style={{
          height: px(27),
          width: px(35),
          color: colorIcon,
        }}
      />
    ) : sector?.watersideObject?.includes?.('hotel') ? (
      <HotelIcon
        style={{
          height: px(34.262),
          width: px(29.446),
          color: colorIcon,
        }}
      />
    ) : sector?.services?.find?.(i => i?.startsWith?.('lure')) ? (
      <LureIcon
        style={{
          width: px(27),
          height: px(24),
          color: colorIcon,
        }}
      />
    ) : (
      <ShoreIcon
        style={{
          width: px(31),
          height: px(29),
          color: colorIcon,
        }}
      />
    );
  }, []);

  const getReservations = useMemo(() => {
    // eslint-disable-next-line sonarjs/no-unused-collection
    const reservationArray = [];

    let reservatonsFound = isUserOwnerObject ? objectReservations?.data : reservations;

    if (isArray(reservatonsFound) && reservatonsFound.length > 0) {
      /**
       * unInclide PENDING && PAUSE && SPORT
       */
      reservatonsFound = reservatonsFound.filter(
        item =>
          item?.status !== ReservationStatus.PENDING &&
          item?.type !== ReservetionsTypes.PAUSE &&
          item?.type !== ReservetionsTypes.SPORT,
      );
      /**
       * Filter CANCELLED & REJECTED
       */
      if (
        reservationStatus === ReservationStatusForMenu.CANCELLED ||
        reservationStatus === ReservationStatusForMenu.REJECTED
      ) {
        reservatonsFound = reservatonsFound.filter(
          item =>
            item?.status === ReservationStatus.CANCELLED ||
            item?.status === ReservationStatus.REJECTED,
        );
      }
      /**
       * Filter PAST (COMPLETE)
       */
      if (reservationStatus === ReservationStatusForMenu.PAST) {
        reservatonsFound = reservatonsFound.filter(
          item => item?.status === ReservationStatus.COMPLETE,
        );
      }

      /**
       * Filter UPCOMING startDate > now date
       */
      if (reservationStatus === ReservationStatusForMenu.UPCOMING) {
        reservatonsFound = reservatonsFound.filter(
          item =>
            item?.status === ReservationStatus.CONFIRMED && new Date(item.startDate) > new Date(),
        );
      }
      /**
       * Filter CURRENT startDate < now date
       */
      if (reservationStatus === ReservationStatusForMenu.CURRENT) {
        reservatonsFound = reservatonsFound.filter(
          item =>
            item?.status === ReservationStatus.START &&
            new Date(item.startDate) < new Date() &&
            new Date(item.endDate) > new Date(),
        );
      }

      if (calendarData?.startDate && calendarData.endDate) {
        reservatonsFound = reservatonsFound.filter(
          item =>
            new Date(item.startDate) >= new Date(calendarData?.startDate) &&
            new Date(item.startDate) <= new Date(calendarData.endDate),
        );
      }

      // eslint-disable-next-line no-restricted-syntax
      for (const item of reservatonsFound) {
        const {
          id,
          startDate,
          endDate,
          user: { name, avatar, country, town },
          sections,
          penalty,
          priceRate,
        } = item ?? {};
        const transformedPlaceOfNames = sections[0].place.map(el => {
          return PlaceTypes[el?.name];
        });

        sections[0].icon = iconMode('white', sections[0]);
        sections[0].type = transformedPlaceOfNames.join(' ');

        reservationArray.push({
          id,
          startDate: new Date(startDate.toString()),
          endDate: new Date(endDate.toString()),
          avatar: avatar?.url ? `${import.meta.env.VITE_REACT_APP_STATIC_URL}${avatar?.url}` : null,
          name,
          location: `${country} ${town}`,
          sector: sections[0],
          overtimePeriod:
            item?.status === ReservetionsTypes.COMPLETE
              ? (penalty / priceRate.checkoutPenalty) * CheckoutTime[priceRate?.checkoutTimeLimit]
              : CheckoutTime[priceRate?.checkoutTimeLimit],
          gothicPeriod: CheckoutTime[sections[0].section_allowance.prefDeparture],
        });
      }
    }

    return reservationArray;
  }, [reservations, objectReservations, calendarData]);

  const [reservations1, date] = useMemo(
    () => [
      [
        {
          id: 1,
          startDate: new Date(2024, 5, 26, 1),
          endDate: new Date(2024, 5, 26, 11),
          avatar: testAvatarImage,
          name: 'Test',
          sector: 123,
          // время без штрафного периода
          gothicPeriod: 120,
          // время с штрафны периодом периода
          overtimePeriod: 120,
        },
        {
          id: 2,
          startDate: new Date(2024, 5, 26, 8),
          endDate: new Date(2024, 5, 26, 13),
          name: 'Test',
          sector: 123,
          avatar: testAvatarImage,
        },
      ],
      new Date(2024, 5, 26),
    ],
    [],
  );

  const handlePinClick = useCallback(pin => {
    const {
      id,
      sector: {
        location: { eventId },
      },
    } = pin.reservations[0] ?? {};

    navigate(`/booking/${eventId}/reservation/${id}`);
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
              date={
                calendarData?.startDate ? new Date(calendarData?.startDate.toString()) : currentTime
              }
              single={false}
              hourOvertimePayment={700}
              reservations={getReservations}
              onPinClick={handlePinClick}
            />
            <Calendar
              isPreviousDates
              value={calendarData}
              ownerView={false}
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
