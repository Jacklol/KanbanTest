import { urlToBlob } from '../../../utils/blob';
import { INITIAL_STATE } from '../../constants';

export const arrayToObject = arr => {
  console.log('arr', arr);

  return arr === undefined || arr?.length === 0
    ? undefined
    : Array?.isArray(arr)
      ? Object.assign(arr.map(k => ({ [k]: true })))
      : { [arr]: true };
};

export const objectToArray = obj => Object?.keys(obj)?.filter(key => key !== 'number');

export const mapSectorToFields = (sector, locationCategory) => {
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
    type: sector?.type ?? locationCategory ?? def?.type,
    conditions: sector?.conditions ?? def?.conditions,
    landscape: sector?.landscape ?? def?.landscape,
    aquazone: sector?.aquazone ?? def?.aquazone,
    services: sector?.services ?? def?.services,
    forRest: sector?.forRest ?? def?.forRest,
    objectDescription: sector?.description ?? def?.objectDescription,
    name: sector?.name ?? def?.name,
    watersideObject: sector?.objects ?? def?.watersideObject,
    place: sector?.place ? objectToArray(sector?.place) : def?.place,
    objectType: sector?.objectType ? objectToArray(sector?.objectType)?.[0] : def?.objectType,
    sleepPlaces:
      sector?.conveniences?.find?.(({ name }) => name === 'bed')?.number ?? def?.sleepPlaces,
    capacityNumber: sector?.objectType?.number ?? def?.capacityNumber,
    freeZoneNumber: sector?.place?.number ?? def?.freeZoneNumber,
    photos:
      sector?.images?.map?.(({ url }) => ({
        src: `${process?.env?.REACT_APP_STATIC_URL}${url}`,
      })) ?? def?.photos,
    schemas:
      sector?.schemas?.map?.(({ url }) => ({
        src: `${process?.env?.REACT_APP_STATIC_URL}${url}`,
      })) ?? def?.schemas,
  };
};

export const mapFieldsToPayload = async (fields, locationId) => {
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
    photos,
    schemas,
    forRest,
    aquazone,
    services,
    name,
  } = fields;

  return {
    locationId,
    number,
    type,
    landscape,
    conditions,
    direction,
    fishType,
    aquazone,
    discipline,
    forRest,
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
    name,
    services,
    objects,
    objectType: {
      ...arrayToObject(objectType),
      number: capacityNumber,
    },
    images: await Promise.all(photos?.map(({ src }) => urlToBlob(src))),
    schemas: await Promise.all(schemas?.map(({ src }) => urlToBlob(src))),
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
