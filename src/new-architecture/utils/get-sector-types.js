const lurePlace = 'прикормка';

const PlaceTypes = {
  bridge: 'мостик',
  pontoon: 'пантон',
  english: 'английский берег',
  wild: 'дикий берег',
  free: 'FREE ZONE',
  winterFromIce: 'зимняя со льда',
  bath: 'баня',
  cottage: 'коттедж',
  safari: 'сафари - тент',
  trailer: 'вагончик',
  house: 'домик',
  ecoHouse: 'эко-домик',
  alcove: 'беседка',
  tent: 'навес',
  hotel: 'отель',
  boat: 'прокат лодки',
  myBoat: 'со своей лодкой',
  dinghy: 'аренда кораблика',
  myDinghy: 'со своим корабликом',
  fishMat: 'аренда мата для рыбы',
  fishingRod: 'аренда удилища',
  spinning: 'аренда спининга',
  landingNet: 'аренда подсака',
  cage: 'садок',
  float: 'аренда маркер. поплавка',
  instructor: 'инструктор',
  grill: 'аренда мангала',
  lure1: lurePlace,
  lure2: lurePlace,
  lure3: lurePlace,
  lure4: lurePlace,
  lure5: lurePlace,
  lure6: lurePlace,
  lure7: lurePlace,
};

export const getSectorTypes = reservation => {
  const { place, objects, services } = reservation?.section?.[0]?.section || {};
  const sectorConditions = [
    ...(place?.map(item => item.name) || []),
    ...(objects || []),
    ...(services || []),
  ];

  return sectorConditions.reduce(
    (acc, curr) =>
      acc +
      (PlaceTypes[curr]?.length > 0 ? `${acc.length > 0 ? ', ' : ''}${PlaceTypes[curr]}` : ''),
    '',
  );
};

export const getReservationSubtitle = searchInputResult => {
  const section = searchInputResult?.section?.[0]?.section;
  if (!section) return '-';
  const sectorLabel = section.type === 'SERVICE' ? '' : 'Сектор';
  const sectorNumber = section.type === 'SERVICE' ? '' : section.number;
  const types = getSectorTypes(searchInputResult);

  const typesFormatted =
    types.length > 0 && section.type !== 'SERVICE'
      ? `, ${types}`
      : `${types.charAt(0).toUpperCase()}${types.slice(1)}`;
  return `${sectorLabel} ${sectorNumber}${typesFormatted}`;
};
