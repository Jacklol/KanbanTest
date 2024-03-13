/* eslint-disable react/jsx-no-useless-fragment */
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getFavourites } from '../actions/favourites';
import { px } from '../constants/Px';
import { authSelector } from '../selectors/auth';
import { favouritesSelector } from '../selectors/favourites';
import { Card } from './card';
import { CardCompetition } from './card-competition';

export const FavouritesCards = () => {
  const dispatch = useDispatch();
  const cards = useSelector(favouritesSelector);
  const auth = useSelector(authSelector);

  const [selectedCard, setSelectedCard] = useState({});

  useEffect(() => {
    if (auth) dispatch(getFavourites());
  }, []);

  const [showPopup, SetShowPopup] = useState(false);

  console.log(cards);

  return (
    <>
      {cards?.filter(card => !card?.event?.deletedAt)?.length === 1 ? (
        <div className="col w-1/2">
          <div
            aria-hidden
            onClick={() => {
              setSelectedCard(cards[0]);
            }}
          >
            {cards[0].event && (
              <Card
                id={cards[0]?.event?.id}
                title={cards[0]?.event?.name}
                blocked={cards[0].event?.status}
                addressTitle={
                  cards[0]?.event?.EventContact?.region ||
                  cards[0]?.event?.EventContact?.district ||
                  cards[0]?.event?.region
                }
                address={cards[0]?.event?.EventContact?.town || cards[0]?.event?.address}
                image={
                  cards[0]?.event?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')?.imageUrl
                    ? `${process.env?.REACT_APP_STATIC_URL}${
                        cards[0]?.event?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')
                          ?.imageUrl
                      }`
                    : cards[0]?.event?.image
                }
                style={{
                  marginBottom: px(8),
                }}
                setShowPopup={SetShowPopup}
              />
            )}
            {cards[0].competition && (
              <CardCompetition
                item={cards[0]?.competition}
                id={cards[0]?.competition?.id}
                title={cards[0]?.competition?.name}
                blocked={cards[0].competition?.status}
                addressTitle={
                  cards[0]?.competition?.contacts?.region ||
                  cards[0]?.competition?.contacts?.district ||
                  cards[0]?.competition?.region
                }
                address={cards[0]?.competition?.contacts?.town || cards[0]?.competition?.address}
                image={
                  cards[0]?.competition?.attachments?.find?.(i => i?.type === 'POSTCARD')?.url
                    ? `${process.env?.REACT_APP_STATIC_URL}${
                        cards[0]?.competition?.attachments?.find?.(i => i?.type === 'POSTCARD')?.url
                      }`
                    : cards[0]?.competition?.image
                }
                style={{
                  marginBottom: px(8),
                }}
                setShowPopup={SetShowPopup}
              />
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="col w-1/2">
            {cards
              ?.filter(card => !card?.event?.deletedAt)
              ?.filter((_, index) => index % 2 === 0)
              .map((item, key) => (
                <div
                  aria-hidden
                  key={item?.id || key}
                  onClick={e => {
                    setSelectedCard(item);
                  }}
                >
                  {item?.event && (
                    <Card
                      id={item?.event?.id}
                      title={item?.event?.name}
                      blocked={item.event?.status}
                      addressTitle={
                        item?.event?.EventContact?.region ||
                        item?.event?.EventContact?.district ||
                        item?.event?.region
                      }
                      address={item?.event?.EventContact?.town || item?.event?.address}
                      image={
                        item?.event?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')?.imageUrl
                          ? `${process.env?.REACT_APP_STATIC_URL}${
                              item?.event?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')
                                ?.imageUrl
                            }`
                          : item?.event?.image
                      }
                      style={{
                        marginBottom: px(8),
                      }}
                      setShowPopup={SetShowPopup}
                    />
                  )}
                  {item?.competition && !item?.competition?.deletedAt && (
                    <CardCompetition
                      item={item?.competition}
                      id={item?.competition?.id}
                      title={item?.competition?.name}
                      blocked={item?.competition?.status}
                      addressTitle={
                        item?.competition?.contacts?.region ||
                        item?.competition?.EventContact?.district ||
                        item?.competition?.region
                      }
                      address={item?.competition?.EventContact?.town || item?.competition?.address}
                      image={
                        item?.competition?.attachments?.find?.(i => i?.type === 'POSTCARD')?.url
                          ? `${process.env?.REACT_APP_STATIC_URL}${
                              item?.competition?.attachments?.find?.(i => i?.type === 'POSTCARD')
                                ?.url
                            }`
                          : item?.competition?.image
                      }
                      style={{
                        marginBottom: px(8),
                      }}
                      setShowPopup={SetShowPopup}
                    />
                  )}
                </div>
              ))}
          </div>
          <div
            style={{
              paddingTop: px(20),
            }}
            className="col w-1/2"
          >
            {cards
              ?.filter(card => !card?.event?.deletedAt)
              ?.filter((_, index) => index % 2 !== 0)
              .map((item, key) => (
                <div
                  aria-hidden
                  onClick={e => {
                    setSelectedCard(item);
                  }}
                  key={item?.id || key}
                >
                  {item?.event && (
                    <Card
                      id={item?.event?.id}
                      title={item?.event?.name}
                      blocked={item.event?.status}
                      addressTitle={
                        item?.event?.EventContact?.region ||
                        item?.event?.EventContact?.district ||
                        item?.event?.region
                      }
                      address={item?.event?.EventContact?.town || item?.event?.address}
                      image={
                        item?.event?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')?.imageUrl
                          ? `${process.env?.REACT_APP_STATIC_URL}${
                              item?.event?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')
                                ?.imageUrl
                            }`
                          : item?.event?.image
                      }
                      style={{
                        marginBottom: px(8),
                      }}
                      setShowPopup={SetShowPopup}
                    />
                  )}
                  {item?.competition && !item?.competition?.deletedAt && (
                    <CardCompetition
                      item={item?.competition}
                      id={item?.competition?.id}
                      title={item?.competition?.name}
                      blocked={item?.competition?.status}
                      addressTitle={
                        item?.competition?.contacts?.region ||
                        item?.competition?.EventContact?.district ||
                        item?.competition?.region
                      }
                      address={item?.competition?.EventContact?.town || item?.competition?.address}
                      image={
                        item?.competition?.attachments?.find?.(i => i?.type === 'POSTCARD')?.url
                          ? `${process.env?.REACT_APP_STATIC_URL}${
                              item?.competition?.attachments?.find?.(i => i?.type === 'POSTCARD')
                                ?.url
                            }`
                          : item?.competition?.image
                      }
                      style={{
                        marginBottom: px(8),
                      }}
                      setShowPopup={SetShowPopup}
                    />
                  )}
                </div>
              ))}
          </div>
        </>
      )}
    </>
  );
};

export default FavouritesCards;
