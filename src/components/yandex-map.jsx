/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable sonarjs/no-duplicate-string */
/* eslint-disable no-restricted-syntax */
/* eslint-disable unicorn/prefer-array-flat-map */
/* eslint-disable unicorn/no-null */
import { Map, YMaps } from '@pbe/react-yandex-maps';
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';

import { getCompetitions } from '../actions/competition';
import { getAllEvents } from '../actions/event';
import { addFavourites, deleteFavourites, getFavourites } from '../actions/favourites';
import { getGuides } from '../actions/guide';
import { px } from '../constants/Px';
// eslint-disable-next-line import/no-cycle
import { BackButton, CircleButton } from '../new-architecture/shared';
import { authSelector } from '../selectors/auth';
import { cardsSelector } from '../selectors/event';
import { favouritesSelector } from '../selectors/favourites';
import { TypesIcon } from '../types/TypesIcon';
import { Card } from './card';
import { CardCompetition } from './card-competition';
import { CardGuide } from './card-guide';
import MapMarks from './map-components/map-marks';

export const YandexMap = ({ isMapOpen, ...props }) => {
  const navigate = useNavigate();

  const [selectedCard, setSelectedCard] = useState(null);

  const auth = useSelector(authSelector);
  const favouritesCards = useSelector(favouritesSelector);

  const dispatch = useDispatch();
  const cards = useSelector(cardsSelector);

  useEffect(() => {
    dispatch(getAllEvents());
    dispatch(getCompetitions());
    dispatch(getGuides());
    if (auth) dispatch(getFavourites());
  }, [auth, dispatch]);

  const isFavorite = useMemo(
    () =>
      favouritesCards?.some(item => item?.eventId === selectedCard?.id) ||
      favouritesCards?.some(item => item?.competitionId === selectedCard?.id) ||
      favouritesCards?.some(item => item?.guideId === selectedCard?.id),
    [favouritesCards, selectedCard],
  );

  const handleNavigateLogin = () => {
    if (auth) {
      if (isFavorite)
        dispatch(
          deleteFavourites({
            id:
              favouritesCards.find(item => item?.eventId === selectedCard?.id)?.id ||
              favouritesCards?.find(item => item?.competitionId === selectedCard?.id)?.id ||
              favouritesCards?.find(item => item?.guideId === selectedCard?.id)?.id,
          }),
        );
      else
        dispatch(
          addFavourites({
            ...selectedCard,
            eventId: selectedCard?.EventContact ? selectedCard?.id : null,
            competitionCabinetId: selectedCard?.contacts ? selectedCard?.id : null,
            guideId: selectedCard?.contact ? selectedCard?.id : null,
          }),
        );
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="map-container">
      <BackButton
        onClick={() => {
          navigate('/');
        }}
        circle
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          overflow: 'hidden',
          width: '100%',
          height: '100dvh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <YMaps version="2.1">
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
            className="h-full w-full"
            onClick={() => {
              setSelectedCard(null);
            }}
          >
            <MapMarks
              cards={cards}
              setSelectedCard={setSelectedCard}
              favouritesCards={favouritesCards}
            />
          </Map>
        </YMaps>
        {selectedCard && (
          <div className="fixed left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 transform">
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
              {selectedCard.EventContact && (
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
                      ? `${import.meta.env?.VITE_REACT_APP_STATIC_URL}${
                          selectedCard?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')
                            ?.imageUrl
                        }`
                      : selectedCard?.image
                  }
                  className="w-full"
                  outlined
                />
              )}
              {selectedCard.contacts && (
                <CardCompetition
                  id={selectedCard?.id}
                  item={selectedCard}
                  title={selectedCard?.name}
                  blocked={selectedCard.status}
                  addressTitle={selectedCard?.contacts?.district}
                  address={selectedCard?.contacts?.town}
                  street={selectedCard?.contacts?.street}
                  image={
                    selectedCard?.attachments?.find?.(i => i?.type === 'POSTCARD')?.url
                      ? `${import.meta.env?.VITE_REACT_APP_STATIC_URL}${
                          selectedCard?.attachments?.find?.(i => i?.type === 'POSTCARD')?.url
                        }`
                      : selectedCard?.image
                  }
                  className="w-full"
                  outlined
                />
              )}
              {selectedCard.contact && (
                <CardGuide
                  id={selectedCard?.id}
                  item={selectedCard}
                  title={selectedCard?.name}
                  blocked={selectedCard.status}
                  addressTitle={selectedCard?.contact?.district}
                  address={selectedCard?.contact?.town}
                  image={
                    selectedCard?.attachments?.find?.(i => i?.type === 'POSTCARD')?.url
                      ? `${import.meta.env?.VITE_REACT_APP_STATIC_URL}${
                          selectedCard?.attachments?.find?.(i => i?.type === 'POSTCARD')?.url
                        }`
                      : selectedCard?.image
                  }
                  className="w-full"
                  outlined
                />
              )}
              <div
                className="flex w-full items-center justify-center"
                style={{ marginTop: px(16) }}
              >
                <CircleButton
                  onClick={handleNavigateLogin}
                  icon={{
                    type: TypesIcon.STAR,
                    viewBox: '0 0 27.5 26.233',
                    width: px(27.5),
                    height: px(26.233),
                    fill: isFavorite ? 'white' : '#0a84fe',
                  }}
                  className={`${isFavorite ? '!bg-[#39CA1C]' : '!bg-[#ffffff]'}`}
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
