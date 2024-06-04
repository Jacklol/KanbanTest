import bgBlue from '@assets/images/bg-blue.jpg';
import { isObject } from 'lodash';
import React, { useContext, useLayoutEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router';
import { Link } from 'react-router-dom';

import { getProfile } from '../../actions/profile';
import { TypesIcon } from '../../types/TypesIcon';
import { Dropdown, Icon } from '../shared';
import { px } from '../utils';
import { bookingContext } from './context';
import { useBooking } from './hooks';
import { Header } from './shared/header';

const fisshingOffer = {
  name: 'РЫБАЛКА',
  icon: (
    <Icon
      type={TypesIcon.BIGFISH}
      viewBox="0 0 50.226 22.966"
      width={px(50.226)}
      height={px(22.966)}
    />
  ),
  handler: () => {
    console.log('РЫБАЛКА');
  },
  offers: ['МОСТИК', 'НАВЕС', 'ДОМИК', 'FREE ZONE', '...'],
};

const arrayOfOffersClient = [
  fisshingOffer,
  {
    name: 'ОТДЫХ',
    icon: (
      <Icon type={TypesIcon.RELAX} viewBox="0 0 17.99 42.92" width={px(17.99)} height={px(42.92)} />
    ),
    handler: () => {},
    offers: ['ОТЕЛЬ', 'КОТТЕДЖ', 'БЕСЕДКА', 'БАНЯ, САУНА', '...'],
  },
  {
    name: 'УСЛУГИ',
    icon: (
      <Icon type={TypesIcon.BOAT} viewBox="0 0 52.43 42.52" width={px(52.43)} height={px(42.52)} />
    ),
    handler: () => {},
    offers: ['ЛОДКА', 'СНАСТИ', 'ПРИКОРМКА', 'ОБОРУДОВАНИЕ', '...'],
  },
];

const arrayOfOffersOwner = [
  fisshingOffer,
  {
    name: 'ПАУЗА',
    icon: (
      <Icon
        type={TypesIcon.REPAIR}
        viewBox="0 0 36.96 35.78"
        width={px(36.96)}
        height={px(35.78)}
      />
    ),
    handler: () => {},
    offers: ['РЕМОНТ', 'АВАРИЯ', 'УЧЕТ', 'ПЕРЕРЫВ', '...'],
  },
  {
    name: 'СПОРТ',
    icon: (
      <Icon type={TypesIcon.COMPETITION} viewBox="0 0 31 35.78" width={px(31)} height={px(35.78)} />
    ),
    handler: () => {},
    offers: ['ТУРНИР', 'ЧЕМПИОНАТ', 'СОРЕВНОВАНИЕ', 'ВСТРЕЧА', '...'],
  },
];

export const BookingPage = () => {
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();
  const { data } = useContext(bookingContext);
  const [userId, setUserId] = useState(null);
  const [objectId, setObjectId] = useState(null);
  const [urlLogoImage, setUrlLogoImage] = useState(null);
  const [isUserOwnerObject, setIsUserOwnerObject] = useState(null);
  const dispatch = useDispatch();
  const { id, createdById, EventAttachment: objectIconsArray } = data?.object?.value?.data ?? {};

  const fishingFound = name => {
    if (data?.locations?.value?.data) {
      const locations = data?.locations?.value?.data;

      if (name === 'РЫБАЛКА') {
        return isObject(locations.find(item => item.type === 'FISHING'));
      }

      if (name === 'ОТДЫХ') {
        return isObject(locations.find(item => item.type === 'REST'));
      }

      if (name === 'УСЛУГИ') {
        return isObject(locations.find(item => item.type === 'SERVICE'));
      }
    }

    return true;
  };

  const getButtonsOffers = arrayOfOffers =>
    arrayOfOffers.map(el => (
      <button
        onClick={el.handler}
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
          opacity: fishingFound(el.name) ? '100%' : '50%',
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
                fontSize: 10,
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

    if (objectIconsArray) {
      const image = objectIconsArray.find(item => item.type === 'LOGO');
      setUrlLogoImage(image?.imageUrl ?? null);
    }

    setObjectId(id);
    setIsUserOwnerObject(createdById === userId);
  }, [userId, urlLogoImage, objectId]);

  return (
    <>
      <Header
        urlLogoImage={urlLogoImage}
        backHandler={() => {
          navigate(`/object/${id}`);
        }}
        isUserOwnerObject={isUserOwnerObject}
        showHeaderTitle
      />
      <main>
        <div
          style={{
            height: '100vh',
            backgroundImage: `url(${bgBlue})`,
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
                items={data.locations?.value.data.map(({ name: label, id: value }) => ({
                  label,
                  value,
                }))}
                value={() =>
                  data.locations?.value.data.find(item => item.type === 'FISHING')?.id ||
                  data.locations?.value.data.find(item => item.type === 'REST')?.id
                }
                onChange={() => {}}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              {getButtonsOffers(isUserOwnerObject ? arrayOfOffersOwner : arrayOfOffersClient)}
            </div>
          </div>
        </div>
      </main>
      {/* TODO: remove this test code start: */}
      {data?.object?.value?.data?.id ? (
        <div>
          <Link
            style={{
              display: 'inline-block',
              fontSize: px(15),
              color: '#0A84FE',
              fontWeight: 400,
              lineHeight: px(18),
            }}
            to={`/booking/${data?.object?.value?.data?.id}/terms-and-conditions`}
          >
            terms
          </Link>
          <br />
          <Link
            style={{
              display: 'inline-block',
              fontSize: px(15),
              color: '#0A84FE',
              fontWeight: 400,
              lineHeight: px(18),
            }}
            to={`/booking/${data?.object?.value?.data?.id}/access-reservation`}
          >
            acets
          </Link>
        </div>
      ) : null}
      {/* TODO: remove this test code end */}
    </>
  );
};
export default BookingPage;
