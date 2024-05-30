import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getGuides } from '../actions/guide';
import cardImage6 from '../assets/images/cards/6.png';
import { px } from '../constants/Px';
import { cardsSelector } from '../selectors/event';
import { listOfGuidesSelector } from '../selectors/guide';
import { CardGuide } from './card-guide';

const GuideCardsColumn = ({ item }) =>
  item.type === 'ad' ? (
    <div>
      <CardGuide
        blocked={item.status}
        image={item?.image}
        item={item}
        addressTitle={item?.contact?.district}
        address={item?.contact?.town}
        title={item?.name}
        link={item?.link}
        fullSize
        style={{
          marginBottom: px(8),
        }}
      />
    </div>
  ) : (
    <div>
      <CardGuide
        id={item?.id}
        item={item}
        title={item?.name}
        blocked={item.status}
        addressTitle={item?.contact?.district}
        address={item?.contact?.town}
        image={
          item?.attachments?.find?.(i => i?.type === 'POSTCARD')?.url
            ? `${import.meta.env?.VITE_REACT_APP_STATIC_URL}${
                item?.attachments?.find?.(i => i?.type === 'POSTCARD')?.url
              }`
            : item?.image
        }
        competitionImage={
          item?.attachments?.find?.(i => i?.type === 'POSTCARD')?.url
            ? `${import.meta.env?.VITE_REACT_APP_STATIC_URL}${
                item?.attachments?.find?.(i => i?.type === 'POSTCARD')?.url
              }`
            : item?.image
        }
        style={{
          marginBottom: px(8),
        }}
      />
    </div>
  );

export const GuideCards = ({ showAllEventsCards, setShowAllEventsCards }) => {
  const advertCards = [
    // eslint-disable-next-line sonarjs/no-duplicate-string
    { link: 'https://booking.fishing', image: cardImage6, type: 'ad' },
    { link: 'https://booking.fishing', image: cardImage6, type: 'ad' },
    { link: 'https://booking.fishing', image: cardImage6, type: 'ad' },
    { link: 'https://booking.fishing', image: cardImage6, type: 'ad' },
  ];
  const dispatch = useDispatch();
  const cards = useSelector(cardsSelector);
  const guideCabinets = useSelector(listOfGuidesSelector);

  useEffect(() => {
    dispatch(getGuides());
  }, []);

  const formattedEventsCards = useMemo(
    () =>
      guideCabinets
        ?.filter(card => !card.deletedAt)
        ?.reduce((accumulator, item, index) => {
          if (index === 2 || (index - 2) % 4 === 0) return [...accumulator, item, advertCards[0]];
          return [...accumulator, item];
        }, []),
    [cards, guideCabinets],
  );

  useEffect(() => {
    if (formattedEventsCards?.length > 8) {
      setShowAllEventsCards(false);
    }
  }, [formattedEventsCards]);

  const cardsToDisplay = useMemo(
    () => (showAllEventsCards ? formattedEventsCards : formattedEventsCards?.slice(0, 8)),
    [formattedEventsCards, showAllEventsCards],
  );

  return (
    <>
      <div className="col w-1/2">
        {cardsToDisplay
          ?.filter((_, index) => index % 2 !== 0)
          ?.map(card => (
            <GuideCardsColumn item={card} key={card.id} />
          ))}
      </div>
      <div
        style={{
          paddingTop: px(20),
        }}
        className="col w-1/2"
      >
        {cardsToDisplay
          ?.filter((_, index) => index % 2 === 0)
          ?.map(card => (
            <GuideCardsColumn item={card} key={card.id} />
          ))}
      </div>
    </>
  );
};

export default GuideCards;
