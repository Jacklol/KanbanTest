import bgBlue from '@assets/images/bg-blue.jpg';
import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { getProfile } from '../../actions/profile';
import { TypesIcon } from '../../types/TypesIcon';
import { Dropdown, Icon } from '../shared';
import { px } from '../utils';
import { CategoryTypes, LocationTypes } from './constants/types';
import { useBooking } from './hooks';
import { CalendarModal } from './shared/calendar-modal';
import { ClockModal } from './shared/clock-modal';
import { Header } from './shared/header';
import { ReservationListModal } from './shared/reservation-list-modal';
import { SearchSportModal } from './shared/search-sport-modal';

const fisshingOffer = {
  name: 'РЫБАЛКА',
  type: 'FISHING',
  icon: (
    <Icon
      type={TypesIcon.BIGFISH}
      viewBox="0 0 50.226 22.966"
      width={px(50.226)}
      height={px(22.966)}
    />
  ),
  offers: ['МОСТИК', 'НАВЕС', 'ДОМИК', 'FREE ZONE', '...'],
};

const arrayOfOffersClient = [
  fisshingOffer,
  {
    name: 'ОТДЫХ',
    type: 'REST',
    icon: (
      <Icon type={TypesIcon.RELAX} viewBox="0 0 17.99 42.92" width={px(17.99)} height={px(42.92)} />
    ),
    offers: ['ОТЕЛЬ', 'КОТТЕДЖ', 'БЕСЕДКА', 'БАНЯ, САУНА', '...'],
  },
  {
    name: 'УСЛУГИ',
    type: 'SERVICE',
    icon: (
      <Icon type={TypesIcon.BOAT} viewBox="0 0 52.43 42.52" width={px(52.43)} height={px(42.52)} />
    ),
    offers: ['ЛОДКА', 'СНАСТИ', 'ПРИКОРМКА', 'ОБОРУДОВАНИЕ', '...'],
  },
];

const arrayOfOffersOwnerFishing = [
  fisshingOffer,
  {
    name: 'ПАУЗА',
    type: 'PAUSE',
    icon: (
      <Icon
        type={TypesIcon.REPAIR}
        viewBox="0 0 36.96 35.78"
        width={px(36.96)}
        height={px(35.78)}
      />
    ),
    offers: ['РЕМОНТ', 'АВАРИЯ', 'УЧЕТ', 'ПЕРЕРЫВ', '...'],
  },
  {
    name: 'СПОРТ',
    type: 'SPORT',
    icon: (
      <Icon type={TypesIcon.COMPETITION} viewBox="0 0 31 35.78" width={px(31)} height={px(35.78)} />
    ),
    offers: ['ТУРНИР', 'ЧЕМПИОНАТ', 'СОРЕВНОВАНИЕ', 'ВСТРЕЧА', '...'],
  },
];

const arrayOfOffersOwnerRest = [
  fisshingOffer,
  {
    name: 'ОТДЫХ',
    type: 'REST',
    icon: (
      <Icon type={TypesIcon.RELAX} viewBox="0 0 17.99 42.92" width={px(17.99)} height={px(42.92)} />
    ),
    offers: ['ОТЕЛЬ', 'КОТТЕДЖ', 'БЕСЕДКА', 'БАНЯ, САУНА', '...'],
  },
  {
    name: 'ПАУЗА',
    type: 'PAUSE',
    icon: (
      <Icon
        type={TypesIcon.REPAIR}
        viewBox="0 0 36.96 35.78"
        width={px(36.96)}
        height={px(35.78)}
      />
    ),
    offers: ['РЕМОНТ', 'АВАРИЯ', 'УЧЕТ', 'ПЕРЕРЫВ', '...'],
  },
];

export const BookingPage = () => {
  const navigate = useNavigate();
  const {
    setData: setBooking,
    data: { locations, object, selectedLocationId },
  } = useBooking();

  const [userId, setUserId] = useState(null);
  const [typePage, setTypePage] = useState('FISHING');
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [showClockModal, setShowClockModal] = useState(false);
  const [showReservationsListModal, setShowReservationsListModal] = useState(false);
  const { pathname } = useLocation();
  const dispatch = useDispatch();

  // TODO: remove demonstrate state show start
  const [show, setShow] = useState(false);
  // TODO: remove demonstrate state show end

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const isUserOwnerObject = useMemo(() => {
    setBooking({
      isUserOwnerObject: object?.createdById === userId,
    });
    return object?.createdById === userId;
  }, [userId, object]);
  const arrayOfOffers = useMemo(() => {
    if (typePage === 'OWNERREST') {
      return arrayOfOffersOwnerRest;
    }

    if (typePage === 'OWNERFISHING') {
      return arrayOfOffersOwnerFishing;
    }

    return arrayOfOffersClient;
  }, [typePage]);

  const defaultDropdownElement = useMemo(
    () =>
      locations?.find(item => item.type === 'FISHING')?.id ||
      locations?.find(item => item.type === 'REST')?.id,
    [locations],
  );

  useEffect(() => {
    if (!selectedLocationId) {
      setBooking({ selectedLocationId: defaultDropdownElement });
    }
  }, [object]);

  const getButtonsOffers = () =>
    arrayOfOffers.map(el => {
      const locationsFound = locations?.find(item => item.type === el.type);

      const isActive = () => {
        if (el.type === LocationTypes.PAUSE || el.type === LocationTypes.SPORT) {
          return false;
        }

        if (el.type === LocationTypes.SERVICE) {
          return false;
        }

        // TODO: if el.type === 'REST' && "SERVICES" and this object have not sectors set unactive
        if (
          (el.type === 'REST' || el.type === 'SERVICE') &&
          locationsFound?.sections?.lenght <= 0
        ) {
          return false;
        }

        return !locationsFound;
      };

      return (
        <button
          key={el.name}
          disabled={isActive()}
          onClick={() => {
            if (!el.type === LocationTypes.PAUSE || !el.type === LocationTypes.SPORT) {
              setBooking({ selectedLocationId });
            }

            if (
              !isUserOwnerObject &&
              el.type === LocationTypes.FISHING &&
              locations.find(item => item.id === selectedLocationId).type === LocationTypes.FISHING
            ) {
              navigate(`/booking/${object?.id}/filter`);
              return;
            }

            if (!el.type === LocationTypes.PAUSE || !el.type === LocationTypes.SPORT) {
              setBooking({ selectedLocationId: locationsFound?.id });
            }

            if (!isUserOwnerObject && selectedLocationId === locationsFound?.id) {
              navigate(`/booking/${object?.id}/filter`);
            }

            if (isUserOwnerObject && selectedLocationId === locationsFound?.id) {
              if (el.type === LocationTypes.FISHING) {
                if (typePage === LocationTypes.FISHING) {
                  setTypePage('OWNERFISHING');
                  return;
                }

                navigate(`/booking/${object?.id}/filter`);
              }

              if (el.type === 'REST') {
                if (typePage === 'FISHING') {
                  setTypePage('OWNERREST');
                  return;
                }

                navigate(`/booking/${object?.id}/filter`);
              }
            }

            if (el.name === CategoryTypes.PAUSE || el.name === CategoryTypes.SPORT) {
              if (el.name === CategoryTypes.PAUSE) {
                setBooking({
                  pauseSportPageType: LocationTypes.PAUSE,
                });
              }
              if (el.name === CategoryTypes.SPORT) {
                setBooking({
                  pauseSportPageType: LocationTypes.SPORT,
                });
              }
              setTimeout(() => {
                navigate(`/booking/${object?.id}/filter`);
              }, 0);
            }
          }}
          className={`border-[#444444] 
          ${el.type === LocationTypes.PAUSE ? 'hover:border-[#FAFA06]' : 'hover:border-[#0A84FE]'} 
          ${el.type === LocationTypes.SPORT ? 'hover:border-[#FE00FF]' : 'hover:border-[#0A84FE]'}`}
          type="button"
          style={{
            width: px(90),
            height: px(207),
            borderWidth: 1,
            borderRadius: px(15),
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: isActive() ? '50%' : '100%',
          }}
        >
          <div
            style={{
              marginTop: px(20),
              marginBottom: px(15),
              height: px(43),
            }}
          >
            {el.icon}
          </div>
          <div style={{ marginBottom: px(15) }}>
            {el.offers.map(item => (
              <p
                key={item}
                style={{
                  color: 'white',
                  fontSize: px(10),
                  textAlign: 'center',
                  lineHeight: 'normal',
                }}
              >
                {item}
              </p>
            ))}
          </div>
          <h4 style={{ color: 'white', fontSize: px(15) }}>{el.name}</h4>
        </button>
      );
    });

  useLayoutEffect(() => {
    // TODO: refactoring set cardHolder to bookingContext on booking page ore service
    dispatch(getProfile()).then(res => setUserId(res.payload.data.id));
  }, [userId, object]);

  return (
    <main
      style={{
        background: 'none',
      }}
    >
      <Header
        backHandler={() => {
          if (typePage === 'OWNERFISHING' || typePage === 'OWNERREST') {
            setTypePage('FISHING');
            return;
          }

          navigate(`/object/${object?.id}`);
        }}
        showLeftBackButton={typePage === 'OWNERFISHING' || typePage === 'OWNERREST'}
        showHeaderTitle
      />
      <div
        style={{
          position: 'fixed',
          width: '100%',
          height: '100dvh',
          backgroundImage: `url(${bgBlue})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100%',
          zIndex: -1,
        }}
      />
      <div>
        <div
          className="flex"
          style={{
            paddingTop: px(29),
            paddingRight: px(46),
            paddingLeft: px(42),
          }}
        >
          <div style={{ width: px(30) }}>
            <Icon
              style={{
                opacity: '50%',
              }}
              type={TypesIcon.SETTINGSBOOKING}
              width={px(20)}
              height={px(19)}
              viewBox="0 0 20 19"
            />
          </div>
          <h4 style={{ fontSize: px(32), color: 'white', opacity: '50%' }}>Предложения</h4>
        </div>
        <div
          style={{
            paddingRight: px(15),
            paddingLeft: px(15),
          }}
        >
          <div
            style={{
              marginBottom: px(20),
            }}
          >
            <Dropdown
              light
              items={locations?.map(({ name: label, id: value }) => ({
                label,
                value,
              }))}
              value={selectedLocationId}
              onChange={val => {
                setBooking({ selectedLocationId: val });
              }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            {getButtonsOffers()}
          </div>
        </div>
      </div>
      {/* TODO: remove this test code start: */}
      <button
        style={{
          fontSize: px(15),
          fontWeight: 400,
          lineHeight: px(18),
          color: '#0A84FE',
          padding: px(10),
          borderWidth: px(1),
          borderColor: 'blue',
          marginBottom: px(2),
        }}
        type="button"
        onClick={() => {
          setShow(true);
        }}
      >
        Demonstration Search Sport Modal
      </button>
      {show && <SearchSportModal />}
      <CalendarModal show={showCalendarModal} onClose={() => setShowCalendarModal(false)} />
      <ClockModal show={showClockModal} onClose={() => setShowClockModal(false)} />
      <ReservationListModal
        show={showReservationsListModal}
        onClose={() => setShowReservationsListModal(false)}
      />
      <div>
        <Link
          onClick={() => {
            setBooking({
              selectedLocationId: 692,
              selectedSectionId: 713,
              slectedPriceId: 61,
              slectedRatesId: 243,
              selectedDate: { startDate: 'ПТ, 09 авг', dateEnd: 'ПТ, 09 авг' },
              // TODO: tiketId from server in service
              tiketId: false,
              people: '0 + 1',
            });
          }}
          style={{
            display: 'inline-block',
            fontSize: px(15),
            color: '#0A84FE',
            fontWeight: 400,
            lineHeight: px(18),
            padding: px(10),
            borderWidth: px(1),
            borderColor: 'blue',
            marginBottom: px(2),
          }}
          to={`/booking/${object?.id}/bookable-object/ticket/692`}
        >
          Demonstration Bookable Ticket
        </Link>
        <Link
          onClick={() => {
            setBooking({
              selectedLocationId: 692,
              selectedSectionId: 713,
              slectedPriceId: 61,
              slectedRatesId: 243,
              selectedDate: { startDate: 'ПТ, 09 авг', dateEnd: 'ПТ, 09 авг' },
              // TODO: tiketId from server in service
              tiketId: false,
              people: '0 + 1',
            });
          }}
          style={{
            display: 'inline-block',
            fontSize: px(15),
            color: '#0A84FE',
            fontWeight: 400,
            lineHeight: px(18),
            padding: px(10),
            borderWidth: px(1),
            borderColor: 'blue',
            marginBottom: px(2),
          }}
          to={`/booking/${object?.id}/ticket/1700`}
        >
          Demonstration Ticket
        </Link>
        <button
          style={{
            fontSize: px(15),
            fontWeight: 400,
            lineHeight: px(18),
            color: '#0A84FE',
            padding: px(10),
            borderWidth: px(1),
            borderColor: 'blue',
            marginBottom: px(2),
          }}
          type="button"
          onClick={() => {
            setShowCalendarModal(true);
          }}
        >
          Demonstration Calendar Modal
        </button>
        <button
          style={{
            fontSize: px(15),
            fontWeight: 400,
            lineHeight: px(18),
            color: '#0A84FE',
            padding: px(10),
            borderWidth: px(1),
            borderColor: 'blue',
            marginBottom: px(2),
          }}
          type="button"
          onClick={() => {
            setShowClockModal(true);
          }}
        >
          Demonstration Clock Modal
        </button>
        <button
          style={{
            fontSize: px(15),
            fontWeight: 400,
            lineHeight: px(18),
            color: '#0A84FE',
            padding: px(10),
            borderWidth: px(1),
            borderColor: 'blue',
            marginBottom: px(2),
          }}
          type="button"
          onClick={() => {
            setShowReservationsListModal(true);
          }}
        >
          Demonstration Reservations List Modal
        </button>
      </div>
      {/* TODO: remove this test code end */}
    </main>
  );
};
export default BookingPage;
