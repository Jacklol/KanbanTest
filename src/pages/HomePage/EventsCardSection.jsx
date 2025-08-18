/* eslint-disable sonarjs/no-duplicate-string */
import React, { useState } from 'react';
import { useSelector } from 'react-redux';

import { Button } from '@/components';
import EventsCards from '@/components/events-cards';
import Icon from '@/components/Icon';
import COLORS from '@/new-architecture/theme/colors';
import { px } from '@/new-architecture/utils';
import { listOfCompetitionsSelector } from '@/selectors/competition';
import { cardsSelector } from '@/selectors/event';
import { listOfGuidesSelector } from '@/selectors/guide';
import TypesIcon from '@/types/TypesIcon';

const EventsCardSection = () => {
  const cards = useSelector(cardsSelector);
  const guideCabinets = useSelector(listOfGuidesSelector);
  const competitionCabinets = useSelector(listOfCompetitionsSelector);
  const [eventsCardsFilter, setEventsCardsFilter] = useState({
    guides: true,
    competitions: true,
    objects: true,
    isActive: false,
  });

  const allCards = cards &&
    competitionCabinets &&
    guideCabinets && [...cards, ...guideCabinets, ...competitionCabinets];

  return (
    <section
      style={{
        paddingTop: px(10),
        paddingBottom: px(20),
        backgroundColor: 'rgba(11, 131, 254, 0.3)',
      }}
    >
      <div className="container">
        {/*<img*/}
        {/*  src="/seven.webp"*/}
        {/*  style={{*/}
        {/*    width: px(173),*/}
        {/*    margin: '0 auto',*/}
        {/*    marginBottom: px(22),*/}
        {/*    marginTop: px(28),*/}
        {/*  }}*/}
        {/*  alt="Великолепный семёрка"*/}
        {/*/>*/}
        <div className="row">
          <EventsCards
            cards={allCards?.sort((a, b) => {
              if (b.updatedAt > a.updatedAt) {
                return 1;
              }
              if (b.updatedAt < a.updatedAt) {
                return -1;
              }
              return 0;
            })}
            filter={eventsCardsFilter}
          />
        </div>
        {!eventsCardsFilter.isActive && allCards?.length > 7 && (
          <div
            className="cursor-pointer whitespace-nowrap rounded-full  border-[1px] border-solid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'max-content minmax(0,1fr)',
              gap: px(5),
              marginTop: px(2),
              borderColor:
                !eventsCardsFilter.competitions &&
                !eventsCardsFilter.guides &&
                !eventsCardsFilter.objects
                  ? 'rgba(10, 132, 254, 0.3)'
                  : '#0a84fe',
            }}
          >
            <div style={{ display: 'flex', gap: px(10), padding: px(5) }}>
              <Button
                onClick={() => {
                  setEventsCardsFilter({
                    ...eventsCardsFilter,
                    objects: !eventsCardsFilter.objects,
                  });
                }}
                style={{
                  height: px(50),
                  backgroundColor: eventsCardsFilter.objects
                    ? 'rgb(10, 132, 254)'
                    : 'rgb(10, 132, 254, 0.3)',
                  width: px(50),
                  padding: 0,
                  boxShadow: '0px 3px 6px rgba(0, 0, 0, 0.25)',
                }}
              >
                <Icon
                  type={TypesIcon.CHAIR}
                  width={px(24.1)}
                  height={px(26.8)}
                  viewBox="0 0 24.1 26.8"
                  currentColor={COLORS.white}
                />
              </Button>
              <Button
                onClick={() => {
                  setEventsCardsFilter({
                    ...eventsCardsFilter,
                    guides: !eventsCardsFilter.guides,
                  });
                }}
                style={{
                  backgroundColor: eventsCardsFilter.guides
                    ? 'rgb(10, 132, 254)'
                    : 'rgb(10, 132, 254, 0.3)',
                  height: px(50),
                  width: px(50),
                  padding: 0,
                  boxShadow: '0px 3px 6px rgba(0, 0, 0, 0.25)',
                }}
              >
                <Icon
                  type={TypesIcon.EDUCATION}
                  width={px(26.34)}
                  height={px(26.34)}
                  viewBox="0 0 26.34 26.34"
                  currentColor={COLORS.white}
                />
              </Button>
              <Button
                onClick={() => {
                  setEventsCardsFilter({
                    ...eventsCardsFilter,
                    competitions: !eventsCardsFilter.competitions,
                  });
                }}
                style={{
                  backgroundColor: eventsCardsFilter.competitions
                    ? 'rgb(10, 132, 254)'
                    : 'rgb(10, 132, 254, 0.3)',
                  height: px(50),
                  width: px(50),
                  padding: 0,
                  boxShadow: '0px 3px 6px rgba(0, 0, 0, 0.25)',
                }}
              >
                <Icon
                  type={TypesIcon.COMPETITION}
                  width={px(29.26)}
                  height={px(26.34)}
                  viewBox="0 0 29.26 26.34"
                  currentColor={COLORS.white}
                />
              </Button>
            </div>

            <Button
              style={{
                backgroundColor:
                  !eventsCardsFilter.competitions &&
                  !eventsCardsFilter.guides &&
                  !eventsCardsFilter.objects
                    ? 'rgb(10, 132, 254, 0.3)'
                    : 'rgb(10, 132, 254)',

                height: '100%',
                borderRadius: ` 0 9999px 9999px 0`,
                padding: `0 ${px(32)}`,
                fontWeight: 400,
                opacity: 1,
              }}
              onClick={() => setEventsCardsFilter(prev => ({ ...prev, isActive: true }))}
              disabled={
                !eventsCardsFilter.competitions &&
                !eventsCardsFilter.guides &&
                !eventsCardsFilter.objects
              }
            >
              Ещё
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default EventsCardSection;
