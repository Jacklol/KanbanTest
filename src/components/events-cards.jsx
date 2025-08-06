/* eslint-disable default-param-last */
/* eslint-disable unicorn/prefer-ternary */
import React, { useEffect, useMemo } from 'react';
import { useDispatch } from 'react-redux';

import { getCompetitions } from '../actions/competition';
import { getAllEvents } from '../actions/event';
import { getGuides } from '../actions/guide';
import cardImage6 from '../assets/images/ad.png';
import { px } from '../constants/Px';
import { Card } from './card';
import { CardCompetition } from './card-competition';
import { CardGuide } from './card-guide';

export const advertCards = [
  { link: '/', image: cardImage6, type: 'ad' },
  { link: '/', image: cardImage6, type: 'ad' },
  { link: '/', image: cardImage6, type: 'ad' },
  { link: '/', image: cardImage6, type: 'ad' },
];

export const EventsCards = ({ cards, competitions, filter, noAdvertising }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getGuides());
    dispatch(getCompetitions());
    dispatch(getAllEvents());
  }, []);

  const formattedEventsCards = useMemo(() => {
    let cardsWithAds = [];
    if (noAdvertising) {
      cardsWithAds = cards;
    } else {
      cardsWithAds = cards
        ?.filter(card => !card.deletedAt)
        ?.map((eventCard, index) => {
          if (index === 2) return [eventCard, advertCards[0]];
          if ((index - 2) % 4 === 0) return [eventCard, advertCards[0]];
          return eventCard;
        })
        .flat();
    }

    if (filter?.isActive) {
      return cardsWithAds.filter((card, index) => {
        if (card.type === 'ad' || index < 7) return true;
        if (Array.isArray(card.Location)) {
          return filter.objects;
        }
        if (Array.isArray(card.competitionEvents)) {
          return filter.competitions;
        }
        return filter.guides;
      });
    }

    return cardsWithAds;
  }, [cards, noAdvertising, filter]);

  const cardsToDisplay = useMemo(
    () => (filter?.isActive ? formattedEventsCards : formattedEventsCards?.slice(0, 8)),
    [filter?.isActive, formattedEventsCards],
  );

  const renderCard = (item, key, isAd = false, columnType) => {
    const commonProps = {
      key: item?.id || key,
      'aria-hidden': true,
    };
    const style = { marginBottom: px(8) };

    if (Array.isArray(item.Location)) {
      if (isAd) {
        return (
          <div {...commonProps}>
            <Card
              item={item}
              blocked={item.status}
              image={item?.image}
              addressTitle={item?.EventContact?.district}
              address={item?.EventContact?.town}
              street={item?.EventContact?.street}
              title={item?.name}
              link={item?.link}
              fullSize
              style={style}
            />
          </div>
        );
      }
      return (
        <div {...commonProps}>
          <Card
            competitions={competitions}
            item={item}
            id={item?.id}
            title={item?.name}
            blocked={item.status}
            addressTitle={item?.EventContact?.district}
            address={item?.EventContact?.town}
            street={item?.EventContact?.street}
            image={
              item?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')?.imageUrl
                ? `${import.meta.env?.VITE_REACT_APP_STATIC_URL}${
                    item?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')?.imageUrl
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
            style={style}
          />
        </div>
      );
    }

    if (Array.isArray(item.competitionEvents)) {
      if (isAd) {
        return (
          <div {...commonProps}>
            <CardCompetition
              competitions
              blocked={item.status}
              image={item?.image}
              competitionImage={
                item?.attachments?.find?.(i => i?.type === 'POSTCARD')?.url
                  ? `${import.meta.env?.VITE_REACT_APP_STATIC_URL}${
                      item?.attachments?.find?.(i => i?.type === 'POSTCARD')?.url
                    }`
                  : item?.image
              }
              item={item}
              addressTitle={item?.contacts?.district}
              address={item?.contacts?.town}
              street={item?.contacts?.street}
              title={item?.name}
              link={item?.link}
              fullSize
              style={style}
            />
          </div>
        );
      }
      return (
        <div {...commonProps}>
          <CardCompetition
            competitions
            id={item?.id}
            item={item}
            title={item?.name}
            blocked={item.status}
            addressTitle={item?.contacts?.district}
            address={item?.contacts?.town}
            street={item?.contacts?.street}
            image={
              item?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')?.imageUrl
                ? `${import.meta.env?.VITE_REACT_APP_STATIC_URL}${
                    item?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')?.imageUrl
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
            style={style}
          />
        </div>
      );
    }

    if (isAd) {
      return (
        <div {...commonProps}>
          <CardGuide
            blocked={item.status}
            image={
              columnType === 'left'
                ? item?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')?.imageUrl
                  ? `${import.meta.env?.VITE_REACT_APP_STATIC_URL}${
                      item?.EventAttachment?.find?.(i => i?.type === 'POSTCARD')?.imageUrl
                    }`
                  : item?.image
                : item?.image
            }
            competitionImage={
              item?.attachments?.find?.(i => i?.type === 'POSTCARD')?.url
                ? `${import.meta.env?.VITE_REACT_APP_STATIC_URL}${
                    item?.attachments?.find?.(i => i?.type === 'POSTCARD')?.url
                  }`
                : item?.image
            }
            item={item}
            addressTitle={item?.contact?.district}
            address={item?.contact?.town}
            title={item?.name}
            link={item?.link}
            fullSize
            style={style}
          />
        </div>
      );
    }
    return (
      <div {...commonProps}>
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
          style={style}
        />
      </div>
    );
  };

  return (
    <>
      <div className="col w-1/2">
        {cardsToDisplay
          ?.filter((_, index) => index % 2 === 0)
          .map((item, key) => renderCard(item, key, item.type === 'ad', 'left'))}
      </div>
      <div
        style={{
          paddingTop: px(20),
        }}
        className="col w-1/2"
      >
        {cardsToDisplay
          ?.filter((_, index) => index % 2 !== 0)
          .map((item, key) => renderCard(item, key, item.type === 'ad', 'right'))}
      </div>
    </>
  );
};

export default EventsCards;
