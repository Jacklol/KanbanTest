import React, { useEffect, useState } from 'react';
import { px } from '../constants/Px';
import Card from './card';
import { useDispatch, useSelector } from 'react-redux';
import { getFavourites, addFavourites, deleteFavourites } from '../actions/favourites';
import { favouritesSelector } from '../selectors/favourites';
import { authSelector } from '../selectors/auth';

export const FavouritesCards = () => {
  const dispatch = useDispatch();
  const cards = useSelector(favouritesSelector);
  const auth = useSelector(authSelector);

  const [selectedCard, setSelectedCard] = useState({});

  useEffect(() => {
    if (auth) dispatch(getFavourites());
  }, []);

  /* useEffect(() => {
    dispatch(deleteFavourites({id: 5}));
  }, []) */

  /* useEffect(() => {
    dispatch(
      addFavourites({
        eventId: 5,
        id: 1,
        name: 'Москоу Кантри Клаб',
        status: 'BLOCKED',
        eventType: 'game',
        country: 'Россия',
        region: 'Московская область',
        address: 'Г. о. Красногорск, р. п. Нахабино',
        image: 'http://93.125.0.70:3001/uploads/event/1.png',
        discount: ['active', 'weekends'],
        discipline: ['polo', 'motorcycle_racing'],
        direction: [],
        gameType: 'sport',
        participant: [],
        price: [],
        service: [],
        standing: [],
        tournament: [],
        ball: [],
        coordinates: ['54.782635', '32.045287'],
        createdById: 1,
        startsAt: '2020-12-23T12:45:00.000Z',
        blockStartAt: null,
        blockEndsAt: '2023-12-23T12:45:00.000Z',
        blockMessage: null,
        createdAt: '2023-12-04T13:35:12.194Z',
        updatedAt: '2023-12-04T13:59:01.011Z',
      }),
    );
  }, []); */

  const [showPopup, SetShowPopup] = useState(false);

  return (
    <>
      {cards?.length === 1 ? (
        <div className='col w-1/2'>
          <div
            onClick={(e) => {
              setSelectedCard(cards[0]);
            }}
          >
            <Card
              id={cards[0]?.event?.id}
              title={cards[0]?.event.name}
              blocked={cards[0].event.status}
              addressTitle={cards[0]?.event.region}
              address={cards[0]?.event.address}
              image={cards[0]?.event.image}
              style={{
                marginBottom: px(8),
              }}
              setShowPopup={SetShowPopup}
            />
          </div>
        </div>
      ) : (
        <>
          <div className='col w-1/2'>
            {cards
              ?.filter((_, index) => index % 2 === 0)
              .map((item, key) => (
                <div
                  key={item?.id || key}
                  onClick={(e) => {
                    setSelectedCard(item);
                  }}
                >
                  <Card
                  id={item?.event?.id}
                    title={item?.event.name}
                    blocked={item.event.status}
                    addressTitle={item?.event.region}
                    address={item?.event.address}
                    image={item?.event.image}
                    style={{
                      marginBottom: px(8),
                    }}
                    setShowPopup={SetShowPopup}
                  />
                </div>
              ))}
          </div>
          <div
            style={{
              paddingTop: px(20),
            }}
            className='col w-1/2'
          >
            {cards
              ?.filter((_, index) => index % 2 !== 0)
              .map((item, key) => (
                <div
                  onClick={(e) => {
                    setSelectedCard(item);
                  }}
                  key={item?.id || key}
                >
                  <Card
                    id={item?.event?.id}
                    title={item?.event.name}
                    blocked={item.event.status}
                    addressTitle={item?.event.region}
                    address={item?.event.address}
                    image={item?.event.image}
                    style={{
                      marginBottom: px(8),
                    }}
                    setShowPopup={SetShowPopup}
                  />
                </div>
              ))}
          </div>
        </>
      )}
    </>
  );
};

export default FavouritesCards;
