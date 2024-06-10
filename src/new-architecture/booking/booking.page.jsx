import bgBlue from '@assets/images/bg-blue.jpg';
import { isObject } from 'lodash';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { getProfile } from '../../actions/profile';
import { TypesIcon } from '../../types/TypesIcon';
import { Dropdown, Icon } from '../shared';
import { px } from '../utils';
import { useBooking } from './hooks';
import { Header } from './shared/header';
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
  href: '/',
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
    href: '/',
    offers: ['ОТЕЛЬ', 'КОТТЕДЖ', 'БЕСЕДКА', 'БАНЯ, САУНА', '...'],
  },
  {
    name: 'УСЛУГИ',
    type: 'SERVICE',
    icon: (
      <Icon type={TypesIcon.BOAT} viewBox="0 0 52.43 42.52" width={px(52.43)} height={px(42.52)} />
    ),
    href: '/',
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
    href: '/',
    offers: ['РЕМОНТ', 'АВАРИЯ', 'УЧЕТ', 'ПЕРЕРЫВ', '...'],
  },
  {
    name: 'СПОРТ',
    type: 'SPORT',
    icon: (
      <Icon type={TypesIcon.COMPETITION} viewBox="0 0 31 35.78" width={px(31)} height={px(35.78)} />
    ),
    href: '/',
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
    href: '/',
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
    href: '/',
    offers: ['РЕМОНТ', 'АВАРИЯ', 'УЧЕТ', 'ПЕРЕРЫВ', '...'],
  },
];

export const BookingPage = () => {
  const navigate = useNavigate();
  const {
    data: { locations, object },
  } = useBooking();

  const [userId, setUserId] = useState(null);
  const [objectId, setObjectId] = useState(null);
  const [isUserOwnerObject, setIsUserOwnerObject] = useState(null);
  const [arrayOfOffers, setArrayOfOffers] = useState(arrayOfOffersClient);
  const [dropdownSelected, setDropdownSelected] = useState();
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const [countClicks, setCountClicks] = useState([
    { type: 'FISHING', countClick: 0 },
    { type: 'REST', countClick: 0 },
    { type: 'SERVICE', countClick: 0 },
    { type: 'PAUSE', countClick: 0 },
    { type: 'SPORT', countClick: 0 },
  ]);

  // TODO: remove demonstrate state show start
  const [show, setShow] = useState(false);
  // TODO: remove demonstrate state show end

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const fishingFound = type => {
    if (locations) {
      return isObject(locations.find(item => item.type === type));
    }

    return true;
  };

  const getButtonsOffers = () =>
    arrayOfOffers.map(el => (
      <button
        disabled={el.type !== 'PAUSE' || el.type !== 'SPORT' ? false : !fishingFound(el.type)}
        onClick={event => {
          const clickIndex = countClicks.findIndex(item => item.type === el.type);
          const { countClick: countClickFound } = countClicks[clickIndex] ?? {};
          const locationsFound = locations?.find(item => item.type === el.type);
          setDropdownSelected(locationsFound?.id);

          if (!isUserOwnerObject && dropdownSelected === locationsFound?.id) {
            navigate(el.href);
          }

          if (isUserOwnerObject) {
            if (countClickFound === 0) {
              if (el.type === 'FISHING') {
                setArrayOfOffers(arrayOfOffersOwnerFishing);
              }

              if (el.type === 'REST' && isUserOwnerObject) {
                setArrayOfOffers(arrayOfOffersOwnerRest);
              }
            }

            if (el.type === 'PAUSE' || el.type === 'SPORT') {
              navigate(el.href);
            }
          }

          // eslint-disable-next-line no-return-assign, no-param-reassign
          countClicks.map(item => (item.countClick = 0));
          setCountClicks(countClicks);
          countClicks[clickIndex].countClick = 1;
          setCountClicks(countClicks);
        }}
        key={el.name}
        className="border-[#444444] hover:border-[#0A84FE]"
        type="button"
        style={{
          width: px(90),
          height: px(207),
          borderWidth: 1,
          borderRadius: px(15),
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity:
            (el.type === 'PAUSE' || el.type === 'SPORT') && fishingFound(el.type) ? '50%' : '100%',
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
    ));

  useLayoutEffect(() => {
    dispatch(getProfile()).then(res => setUserId(res.payload.data.id));
    setObjectId(object?.id);
    setIsUserOwnerObject(object?.createdById === userId);
    setDropdownSelected(
      () =>
        locations?.find(item => item.type === 'FISHING')?.id ||
        locations?.find(item => item.type === 'REST')?.id,
    );
  }, [userId, objectId]);

  return (
    <main>
      <Header
        backHandler={() => {
          navigate(`/object/${object?.id}`);
        }}
        showLeftBackButton={
          isUserOwnerObject && countClicks.find(item => item.type === 'FISHING')?.countClick > 0
        }
        showHeaderTitle
      />
      <div
        style={{
          backgroundImage: `url(${bgBlue})`,
          backgroundRepeat: 'no-repeat',
          minHeight: px(568),
          backgroundSize: '100%',
        }}
      >
        <div
          style={{
            display: 'flex',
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
              type={TypesIcon.SETTINGSFILTER}
              width={px(20)}
              height={px(19)}
              viewBox="0 0 20 19"
              color="white"
              fill="white"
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
              value={dropdownSelected}
              onChange={() => {}}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            {getButtonsOffers()}
          </div>
        </div>
      </div>
      {/* TODO: remove this test code start: */}
      {object?.id ? (
        <div>
          <br />
          <Link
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
            to={`/booking/${object?.id}/access-reservation`}
          >
            Demonstration Acets
          </Link>
        </div>
      ) : null}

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

      {/* TODO: remove this test code end */}
    </main>
  );
};
export default BookingPage;
