import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getFavourites } from '../actions/favourites';
import { px } from '../constants/Px';
import { authSelector } from '../selectors/auth';
import { favouritesSelector } from '../selectors/favourites';
import { Card } from './card';

export const FavouritesCards = () => {
  const dispatch = useDispatch();
  const cards = useSelector(favouritesSelector);
  const auth = useSelector(authSelector);

  const [selectedCard, setSelectedCard] = useState({});

  useEffect(() => {
    if (auth) dispatch(getFavourites());
  }, []);

  const [showPopup, SetShowPopup] = useState(false);

  return (
    <>
      {cards?.filter(card => !card?.event?.deletedAt)?.length === 1 ? (
        <div className='col w-1/2'>
          <div
            onClick={(e) => {
              setSelectedCard(cards[0]);
            }}
          >
            <Card
              id={cards[0]?.event?.id}
              item={cards[0]?.event}
              title={cards[0]?.event?.name}
              blocked={cards[0].event?.status}
              addressTitle={cards[0]?.event?.EventContact?.region || cards[0]?.event?.EventContact?.district || cards[0]?.event?.region}
              address={cards[0]?.event?.EventContact?.town || cards[0]?.event?.address}
              image={
                cards[0]?.event?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')?.imageUrl
                  ? `${process.env?.REACT_APP_STATIC_URL}${
                    cards[0]?.event?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')?.imageUrl
                    }`
                  : cards[0]?.event?.image
              }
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
              ?.filter(card => !card?.event?.deletedAt)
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
                  item={item?.event}
                    title={item?.event?.name}
                    blocked={item.event?.status}
                    addressTitle={item?.event?.EventContact?.region || item?.event?.EventContact?.district || item?.event?.region}
                    address={item?.event?.EventContact?.town || item?.event?.address}
                    image={
                      item?.event?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')?.imageUrl
                        ? `${process.env?.REACT_APP_STATIC_URL}${
                            item?.event?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')?.imageUrl
                          }`
                        : item?.event?.image
                    }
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
              ?.filter(card => !card?.event?.deletedAt)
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
                    title={item?.event?.name}
                    item={item?.event}
                    blocked={item?.event?.status}
                    addressTitle={item?.event.EventContact?.region || item?.event?.EventContact?.district || item?.event?.region}
                    address={item?.event?.EventContact?.town || item?.event?.address}
                    image={
                      item?.event?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')?.imageUrl
                        ? `${process.env?.REACT_APP_STATIC_URL}${
                            item?.event?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')?.imageUrl
                          }`
                        : item?.event?.image
                    }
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
