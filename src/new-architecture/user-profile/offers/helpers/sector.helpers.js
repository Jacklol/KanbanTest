import { INITIAL_STATE } from '../../constants';

export const arrayToObject = arr =>
  arr === undefined
    ? undefined
    : Array?.isArray(arr)
      ? Object.assign(...arr.map(k => ({ [k]: true })))
      : { [arr]: true };

export const objectToArray = obj => Object?.keys(obj)?.filter(key => key !== 'number');

export const mapSectorToFields = sector => {
  const def = INITIAL_STATE?.sectorFields;

  return {
    ...def,
    facilities: sector?.conveniences?.map?.(({ name }) => name) ?? def?.facilities,
    fishing: sector?.fishingType ?? def?.fishing,
    discipline: sector?.discipline ?? def?.discipline,
    direction: sector?.direction ?? def?.direction,
    addConditions: sector?.additionalConditions ?? def?.addConditions,
    fish: sector?.fishType ?? def?.fish,
    number: sector?.number ?? def?.number,
    type: sector?.type ?? def?.type,
    conditions: sector?.conditions ?? def?.conditions,
    landscape: sector?.landscape ?? def?.landscape,
    objectDescription: sector?.description ?? def?.objectDescription,
    watersideObject: sector?.objects ?? def?.watersideObject,
    place: sector?.place ? objectToArray(sector?.place) : def?.place,
    objectType: sector?.objectType ? objectToArray(sector?.objectType)?.[0] : def?.objectType,
    sleepPlaces:
      sector?.conveniences?.find?.(({ name }) => name === 'bed')?.number ?? def?.sleepPlaces,
    capacityNumber: sector?.objectType?.number ?? def?.capacityNumber,
    freeZoneNumber: sector?.place?.number ?? def?.freeZoneNumber,
  };
};

export const mapFieldsToPayload = (fields, locationId) => {
  const {
    number,
    type,
    landscape,
    conditions,
    objectDescription: description,
    watersideObject: objects,
    objectType,
    place,
    facilities: conveniences,
    fishing: fishingType,
    discipline,
    direction,
    addConditions: additionalConditions,
    fish: fishType,
    capacityNumber,
    freeZoneNumber,
    sleepPlaces,
  } = fields;

  return {
    locationId,
    number,
    type,
    landscape,
    conditions,
    direction,
    fishType,
    discipline,
    conveniences: conveniences?.map?.(convenience => ({
      name: convenience,
      number: convenience === 'bed' ? sleepPlaces : undefined,
    })),
    fishingType,
    additionalConditions,
    place: {
      ...arrayToObject(place),
      number: freeZoneNumber,
    },
    description,
    objects,
    objectType: {
      ...arrayToObject(objectType),
      number: capacityNumber,
    },
  };
};

export const numberStringToArray = number => {
  let numberString = number.toString();
  const numberArray = [];

  if (numberString?.[0]?.match(/[^\d$,.]/)) {
    numberArray?.push?.(numberString?.[0]);
    numberString = numberString.slice(1);
  } else numberArray?.push?.('');

  if (numberString?.[numberString.length - 1]?.match(/[^\d$,.]/)) {
    numberArray?.push?.(numberString?.[numberString.length - 1]);
    numberString = numberString.slice(0, -1);
  } else numberArray?.push?.('');

  if (numberString?.length !== 0) {
    numberArray.splice(1, 0, numberString);
  }

  return numberArray;
};
