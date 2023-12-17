import React, { useEffect, useMemo, useState } from 'react';
import cardImage6 from '../assets/images/cards/6.png';
import { px } from '../constants/Px';
import Card from './card';
import { useDispatch, useSelector } from 'react-redux';
import { getEvent, locationEvent } from '../actions/event';
import { cardsSelector } from '../selectors/event';
import { useNavigate } from 'react-router';


export const EventsCards = ({ showAllEventsCards, setShowAllEventsCards }) => {
  const advertCards = [
    { link: 'https://yudginstudio.by', image: cardImage6, type: 'ad' },
    { link: 'https://yudginstudio.by', image: cardImage6, type: 'ad' },
    { link: 'https://yudginstudio.by', image: cardImage6, type: 'ad' },
    { link: 'https://yudginstudio.by', image: cardImage6, type: 'ad' },
  ];
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cards = useSelector(cardsSelector)

  const [selectedCard, setSelectedCard] = useState({});

  useEffect(() => {
    dispatch(locationEvent({ skip: 0, take: 8 }))
  }, []);

  const [showPopup, SetShowPopup] = useState(false);
  const formattedEventsCards = useMemo(() => {
    return cards
      ?.map((eventCard, index) => {
        if (index === 2) return [eventCard, advertCards[0]];
        if ((index - 2) % 4 === 0) return [eventCard, advertCards[0]];
        return eventCard;
      })
      .flat();
  }, [cards]);

  useEffect(() => {
    if (formattedEventsCards?.length > 8) {
      setShowAllEventsCards(false);
    }
  }, [formattedEventsCards]);

  const cardsToDisplay = useMemo(
    () => (!showAllEventsCards ? formattedEventsCards?.slice(0, 8) : formattedEventsCards),
    [formattedEventsCards, showAllEventsCards],
  );

  return (
    <>
      <div className='col w-1/2'>
        {cardsToDisplay
          ?.filter((_, index) => index % 2 !== 0)
          .map((item, key) => {
            return item.type === 'ad' ? (
              <div    key={item?.id || key} onClick={(e) => setSelectedCard(item)}>
                <Card
                  blocked={item.status}
                  image={item?.image}
                  addressTitle={item?.region}
                  address={item?.address}
                  title={item?.name}
                  link={item?.link}
                  fullSize
                  style={{
                    marginBottom: px(8),
                  }}
                  setShowPopup={SetShowPopup}
                />
              </div>
            ) : (
              <div
                key={item?.id || key}
                onClick={(e) => {
                  setSelectedCard(item);
                  dispatch(getEvent({ id: item?.id }))
                }}
              >
                <Card
                  title={item?.name}
                  blocked={item.status}
                  addressTitle={item?.region}
                  address={item?.address}
                  image={item?.image}
                  style={{
                    marginBottom: px(8),
                  }}
                  setShowPopup={SetShowPopup}
                />
              </div>
            );
          })}
      </div>
      <div
        style={{
          paddingTop: px(20),
        }}
        className='col w-1/2'
      >
        {cardsToDisplay
          ?.filter((_, index) => index % 2 === 0)
          .map((item, key) => {
            return item.type === 'ad' ? (
              <div
                key={item?.id || key}
                onClick={(e) => {
                  setSelectedCard(item);
                }}
              >
                <Card
                  image={item?.image}
                  link={item?.link}
                  addressTitle={item?.region}
                  address={item?.address}
                  title={item?.name}
                  blocked={item.status}
                  fullSize
                  style={{
                    marginBottom: px(8),
                  }}
                  setShowPopup={SetShowPopup}
                />
              </div>
            ) : (
              <div
                onClick={(e) => {
                  setSelectedCard(item);
                  dispatch(getEvent({ id: item?.id }))
                }}
                key={item?.id || key}
              >
                <Card
                  title={item?.name}
                  blocked={item.status}
                  addressTitle={item?.region}
                  address={item?.address}
                  image={item?.image}
                  style={{
                    marginBottom: px(8),
                  }}
                  setShowPopup={SetShowPopup}
                />
              </div>
            );
          })}
      </div>
    </>
  );
};

export default EventsCards;
