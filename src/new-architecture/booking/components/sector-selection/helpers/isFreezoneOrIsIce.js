export const getIsFreeZoneOrIsIce = sector =>
  sector?.place[0] === 'free' ||
  sector?.place[1] === 'free' ||
  sector?.place[0] === 'winterFromIce' ||
  sector?.place[1] === 'winterFromIce';
