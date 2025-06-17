/* eslint-disable sonarjs/no-duplicate-string */
import { Placemark } from '@pbe/react-yandex-maps';
import React from 'react';
import { useSelector } from 'react-redux';

import { listOfCompetitionsSelector } from '@/selectors/competition';
import { listOfGuidesSelector } from '@/selectors/guide';

import defaultMarkComp from '../../assets/images/placemarks/default.svg';
import defaultMarkCompFav from '../../assets/images/placemarks/default-fav.svg';
import defaultMarkGuide from '../../assets/images/placemarks/sport.svg';
import defaultMarkGuideFav from '../../assets/images/placemarks/sport-fav.svg';
import { generateIcon } from './generateIcon';

const renderPlacemark = ({ items = [], getCoords, getId, getName, getIcon, onClick }) =>
  items
    .filter(item => {
      const coords = getCoords(item);
      return !item.deletedAt && coords?.[0] && coords?.[1];
    })
    .map(item => {
      const coords = getCoords(item);
      const id = getId(item);
      const name = getName(item);
      return (
        <Placemark
          key={name + id}
          geometry={coords}
          options={{
            iconLayout: 'default#image',
            iconImageHref: getIcon(item),
            iconImageSize: [50, 50],
          }}
          properties={{
            hintContent: name,
          }}
          onClick={() => onClick(item)}
        />
      );
    });

const MapMarks = ({ cards, setSelectedCard, favouritesCards }) => {
  const competitions = useSelector(listOfCompetitionsSelector);
  const guides = useSelector(listOfGuidesSelector);

  const isFavourite = (item, type) => favouritesCards?.some(fav => fav?.[`${type}Id`] === item.id);

  return [
    ...renderPlacemark({
      items: cards,
      getCoords: c => c?.EventContact?.coordinates,
      getId: c => c.id,
      getName: c => c.name,
      getIcon: c => generateIcon(favouritesCards, c.id, c.Location),
      onClick: c => setSelectedCard(cards.find(x => x.id === c.id)),
    }),
    ...renderPlacemark({
      items: competitions,
      getCoords: c => c?.contacts?.coordinates,
      getId: c => c.id,
      getName: c => c.name,
      getIcon: c => (isFavourite(c, 'competition') ? defaultMarkCompFav : defaultMarkComp),
      onClick: c => setSelectedCard(competitions.find(x => x.id === c.id)),
    }),
    ...renderPlacemark({
      items: guides,
      getCoords: g => g?.contact?.coordinates,
      getId: g => g.id,
      getName: g => g.name,
      getIcon: g => (isFavourite(g, 'guide') ? defaultMarkGuideFav : defaultMarkGuide),
      onClick: g => setSelectedCard(guides.find(x => x.id === g.id)),
    }),
  ];
};

export default MapMarks;
