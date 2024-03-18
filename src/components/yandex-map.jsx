/* eslint-disable unicorn/prefer-array-flat-map */
/* eslint-disable unicorn/no-null */
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { Map, Placemark, YMaps } from 'react-yandex-maps';

import { locationEvent } from '../actions/event';
import { addFavourites, deleteFavourites, getFavourites } from '../actions/favourites';
import defultPlacemark from '../assets/images/placemarks/default.svg';
import defaultFavPlacemark from '../assets/images/placemarks/default-fav.svg';
import halfPlacemark from '../assets/images/placemarks/half-sport.svg';
import halfFavPlacemark from '../assets/images/placemarks/half-sport-fav.svg';
import sportPlacemark from '../assets/images/placemarks/sport.svg';
import sportFavPlacemark from '../assets/images/placemarks/sport-fav.svg';
import { px } from '../constants/Px';
import { BackButton, CircleButton } from '../new-architecture/shared';
import { authSelector } from '../selectors/auth';
import { cardsSelector } from '../selectors/event';
import { favouritesSelector } from '../selectors/favourites';
import { TypesIcon } from '../types/TypesIcon';
import { Card } from './card';

export const YandexMap = ({ isMapOpen, className, setMapOpen, points, ...props }) => {
  const navigate = useNavigate();

  const [selectedCard, setSelectedCard] = useState(null);
  const [showPopup, SetShowPopup] = useState(false);
  const [size, setSize] = useState({});

  const auth = useSelector(authSelector);
  const favouritesCards = useSelector(favouritesSelector);

  const resizeHandler = () => {
    setSize(window.screen.height);
  };

  window.addEventListener('resize', resizeHandler);

  useEffect(
    () => () => {
      window.removeEventListener('resize', resizeHandler);
    },
    [window.screen.height],
  );

  const dispatch = useDispatch();
  const cards = useSelector(cardsSelector);

  useEffect(() => {
    dispatch(locationEvent({ skip: 0 }));
  }, []);

  useEffect(() => {
    if (auth) dispatch(getFavourites());
  }, []);

  const handleNavigateLogin = () => {
    if (auth) {
      if (favouritesCards?.some(item => item?.eventId === selectedCard?.id))
        dispatch(
          deleteFavourites({
            id: favouritesCards.find(item => item?.eventId === selectedCard?.id)?.id,
          }),
        );
      else dispatch(addFavourites({ ...selectedCard, eventId: selectedCard?.id }));
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="map-container">
      <BackButton
        onClick={() => {
          navigate(-1);
        }}
        circle
      />
      <div
        style={{
          position: 'fixed',
          top: 0,
          bottom: 0,
          overflow: 'hidden',
          width: '100vw',
          height: '100dvh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <YMaps version="2.1.79">
          <Map
            {...props}
            defaultState={{
              center: [
                (cards && cards[0]?.EventContact?.coordinates[0]) || 55.45,
                (cards && cards[0]?.EventContact?.coordinates[1]) || 37.36,
              ],
              zoom: 5,
            }}
            modules={['geoObject.addon.hint']}
            className={`h-full w-full ${className || ''}`}
            onClick={() => {
              setSelectedCard(null);
            }}
          >
            {cards
              ?.filter(card => !card.deletedAt)
              ?.map(({ name, EventContact, id, Location }) => (
                <Placemark
                  key={name + id}
                  geometry={[EventContact.coordinates[0], EventContact.coordinates[1]]}
                  options={{
                    // iconColor: 'red',
                    iconLayout: 'default#image',
                    iconImageHref: favouritesCards?.some(item => item?.eventId === id)
                      ? Location?.map(loc => loc.sections)
                          .flat()
                          .every(item => item.fishingType === 'sport') && Location?.map(loc => loc.sections).length > 0
                        ? sportFavPlacemark
                        : Location?.map(loc => loc.sectionGroups)
                              .flat()
                              .map(sg => sg.prices)
                              .flat()
                              .filter(item => item.isCaught).length > 0
                          ? halfFavPlacemark
                          : defaultFavPlacemark
                      : Location?.map(loc => loc.sections)
                            .flat()
                            .every(item => item.fishingType === 'sport') && Location?.map(loc => loc.sections).length > 0
                        ? sportPlacemark
                        : Location?.map(loc => loc.sectionGroups)
                              .flat()
                              .map(sg => sg.prices)
                              .flat()
                              .filter(item => item.isCaught).length > 0
                          ? halfPlacemark
                          : defultPlacemark,
                    iconImageSize: [50, 50],
                  }}
                  properties={{
                    hintContent: name,
                  }}
                  onClick={() => setSelectedCard(cards?.find(c => c?.id === id))}
                />
              ))}
          </Map>
        </YMaps>
        {selectedCard && (
          <div className="fixed   left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 transform">
            <div>
              <CircleButton
                onClick={() => setSelectedCard(null)}
                icon={{
                  type: TypesIcon.CLOSE,
                  viewBox: '0 0 17 17',
                  width: px(17),
                  height: px(17),
                  fill: '#ffffff',
                }}
                className="!bg-[#FF0A0A]"
                style={{
                  zIndex: '100000000',
                  position: 'absolute',
                  right: 'calc(min(calc(-20 * -1 * 0.3125vw), calc(-20 * -1 * 2.4px)) * -1)',
                  top: 'calc(min(calc(-20 * -1 * 0.3125vw), calc(-20 * -1 * 2.4px)) * -1)',
                  width: 'min(calc(40 * 0.3125vw), calc(40 * 2.4px))',
                  height: 'min(calc(40 * 0.3125vw), calc(40 * 2.4px))',
                  border: 'min(calc(1 * 0.3125vw), calc(1 * 2.4px)) solid white',
                }}
              />
              <Card
                id={selectedCard?.id}
                item={selectedCard}
                title={selectedCard?.name}
                blocked={selectedCard.status}
                addressTitle={selectedCard?.EventContact?.district}
                address={selectedCard?.EventContact?.town}
                street={selectedCard?.EventContact?.street}
                image={
                  selectedCard?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')?.imageUrl
                    ? `${process.env?.REACT_APP_STATIC_URL}${
                        selectedCard?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')?.imageUrl
                      }`
                    : selectedCard?.image
                }
                className="w-full"
                outlined
                setShowPopup={SetShowPopup}
              />
              <div
                className="flex w-full items-center justify-center"
                style={{ paddingTop: px(16) }}
              >
                <CircleButton
                  onClick={handleNavigateLogin}
                  icon={{
                    type: TypesIcon.STAR,
                    viewBox: '0 0 27.5 26.233',
                    width: px(27.5),
                    height: px(26.233),
                    fill: favouritesCards?.some(item => item?.eventId === selectedCard?.id)
                      ? 'white'
                      : '#0a84fe',
                  }}
                  className={`${
                    favouritesCards?.some(item => item?.eventId === selectedCard?.id)
                      ? '!bg-[#39CA1C]'
                      : '!bg-[#ffffff]'
                  }`}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default YandexMap;
