import { INITIAL_STATE } from '../../constants';

export const arrayToObject = arr =>
  arr === undefined || arr?.length === 0
    ? undefined
    : Array?.isArray(arr)
      ? Object.assign(...arr.map(k => ({ [k]: true })))
      : { [arr]: true };

export const objectToArray = obj => Object?.keys(obj)?.filter(key => key !== 'id');

export const mapSectorToFields = (sector, locations, selectedLocationId) => {
  const def = INITIAL_STATE?.sectorFields;

  const getPromotion = () => {
    const promotionArr = locations
      ?.find(loc => loc?.id === selectedLocationId)
      ?.promotions?.find(item => item.sections.find(i => i.id === sector.id))?.rates;

    let promo = 0;
    if (promotionArr) {
      for (const pr of promotionArr) {
        if (
          pr.isCaught &&
          pr.caughtValue &&
          pr.caughtValue !== '0 %' &&
          +pr.caughtValue.slice(0, -1) > promo
        ) {
          promo = pr.caughtValue.slice(0, -1);
        }
        if (
          pr.isWithNorm &&
          pr.withNormValue &&
          pr.withNormValue !== '0 %' &&
          +pr.withNormValue.slice(0, -1) > promo
        ) {
          promo = pr.withNormValue.slice(0, -1);
        }
        if (
          pr.isWithoutNorm &&
          pr.withoutNormValue &&
          pr.withoutNormValue !== '0 %' &&
          +pr.withoutNormValue.slice(0, -1) > promo
        ) {
          promo = pr.withoutNormValue.slice(0, -1);
        }
        if (
          pr.isHelp &&
          pr.helpValue &&
          pr.helpValue !== '0 %' &&
          +pr.helpValue.slice(0, -1) > promo
        ) {
          promo = pr.helpValue.slice(0, -1);
        }
        if (pr.cost && pr.cost !== '0 %' && +pr.cost.slice(0, -1) > promo) {
          promo = pr.cost.slice(0, -1);
        }
        if (pr.customRates) {
          for (const cr of pr.customRates) {
            if (cr.checked && cr?.value !== '0 %' && +cr.value.slice(0, -1) > promo) {
              promo = cr?.value.slice(0, -1);
            }
          }
        }
      }
    }
    return promo;
  };

  return {
    ...def,
    id: sector?.id,
    facilities: sector?.conveniences?.map?.(({ name }) => name) ?? def?.facilities,
    fishing: sector?.fishingType ?? def?.fishing,
    discipline: sector?.discipline ?? def?.discipline,
    direction: sector?.direction ?? def?.direction,
    addConditions: sector?.additionalConditions ?? def?.addConditions,
    fish: sector?.fishType ?? def?.fish,
    number: sector?.number ?? def?.number,
    conditions: sector?.conditions ?? def?.conditions,
    landscape: sector?.landscape ?? def?.landscape,
    aquazone: sector?.aquazone ?? def?.aquazone,
    services: sector?.services ?? def?.services,
    forRest: sector?.forRest ?? def?.forRest,
    objectDescription: sector?.description ?? def?.objectDescription,
    name: sector?.name ?? def?.name,
    watersideObject: sector?.objects ?? def?.watersideObject,
    place: sector?.place?.map?.(({ name }) => name) ?? def?.place,
    objectType: sector?.objectType ? objectToArray(sector?.objectType)?.[0] : def?.objectType,
    sleepPlaces:
      sector?.conveniences?.find?.(({ name }) => name === 'bed')?.number ?? def?.sleepPlaces,
    capacityNumber: sector?.objectType?.number ?? def?.capacityNumber,
    freeZoneNumber:
      sector?.place?.find?.(({ name }) => name === 'free')?.number ?? def?.freeZoneNumber,
    winterFromIceNumber:
      sector?.place?.find?.(({ name }) => name === 'winterFromIce')?.number ??
      def?.winterFromIceNumber,
    photos:
      sector?.images
        ?.sort?.((a, b) => a.priority - b.priority)
        ?.map?.(({ url }, index) => ({
          src: `${import.meta.env?.VITE_REACT_APP_STATIC_URL}${url}`,
          first: index === 0,
        })) ?? def?.photos,
    schemas:
      sector?.schemas
        ?.sort?.((a, b) => a.priority - b.priority)
        ?.map?.(({ url }) => ({
          src: `${import.meta.env?.VITE_REACT_APP_STATIC_URL}${url}`,
        })) ?? def?.schemas,
    price:
      locations
        ?.find(loc => loc?.id === selectedLocationId)
        ?.prices?.find(price => price?.sections?.map(section => section?.id)?.includes(sector?.id))
        ?.rates?.filter(
          ({ cost, caughtValue, helpValue, withNormValue, withoutNormValue, customRates }) =>
            cost || caughtValue || helpValue || withNormValue || withoutNormValue,
        )?.length > 0
        ? Math?.min?.apply?.(
            null,
            locations
              ?.find(loc => loc?.id === selectedLocationId)
              ?.prices?.find(price =>
                price?.sections?.map(section => section?.id)?.includes(sector?.id),
              )
              ?.rates?.filter(
                ({ cost, caughtValue, helpValue, withNormValue, withoutNormValue, customRates }) =>
                  cost || caughtValue || helpValue || withNormValue || withoutNormValue,
              )
              ?.map(
                ({
                  cost,
                  isCaught,
                  caughtValue,
                  isHelp,
                  helpValue,
                  isWithNorm,
                  withNormValue,
                  isWithoutNorm,
                  withoutNormValue,
                  customRates,
                }) =>
                  Math?.min(
                    ...[
                      Number(
                        locations?.find(loc => loc?.id === selectedLocationId).type !== 'FISHING' &&
                          cost,
                      ),
                      Number(isCaught && caughtValue),
                      Number(isHelp && helpValue),
                      Number(isWithNorm && withNormValue),
                      Number(isWithoutNorm && withoutNormValue),
                      Math?.min(
                        ...customRates.map(cr =>
                          Number(cr.checked && Number(cr.value) + Number(cost)),
                        ),
                      ),
                    ].filter(item => item !== 0),
                  ) === Number.POSITIVE_INFINITY
                    ? 0
                    : Math?.min(
                        ...[
                          /* !isCaught &&
                          !isHelp &&
                          !isWithNorm &&
                          !isWithoutNorm &&
                          Math?.min(
                            ...customRates.map(cr => Number(cr.checked && Number(cr.value))),
                          ) === Number.POSITIVE_INFINITY
                            ? Number(cost)
                            : 0, */
                          Number(
                            locations?.find(loc => loc?.id === selectedLocationId).type !==
                              'FISHING' && cost,
                          ),
                          Number(isCaught && Number(caughtValue) + Number(cost)),
                          Number(isHelp && Number(helpValue) + Number(cost)),
                          Number(isWithNorm && Number(withNormValue) + Number(cost)),
                          Number(isWithoutNorm && Number(withoutNormValue) + Number(cost)),
                          Math?.min(
                            ...customRates.map(cr =>
                              Number(cr.checked && Number(cr.value) + Number(cost)),
                            ),
                          ),
                        ].filter(item => item !== 0),
                      ),
              ),
          )
        : undefined,
    discount:
      locations
        ?.find(loc => loc?.id === selectedLocationId)
        ?.discounts?.find(discount =>
          discount?.sections?.map(section => section?.id)?.includes(sector?.id),
        )
        ?.rates?.filter(
          ({ cost, caughtValue, helpValue, withNormValue, withoutNormValue }) =>
            cost || caughtValue || helpValue || withNormValue || withoutNormValue,
        )?.length > 0
        ? Math?.min?.apply?.(
            null,
            locations
              ?.find(loc => loc?.id === selectedLocationId)
              ?.discount?.find(discount =>
                discount?.sections?.map(section => section?.id)?.includes(sector?.id),
              )
              ?.rates?.filter(
                ({ cost, caughtValue, helpValue, withNormValue, withoutNormValue }) =>
                  cost || caughtValue || helpValue || withNormValue || withoutNormValue,
              )
              ?.map(({ cost, caughtValue, helpValue, withNormValue, withoutNormValue }) =>
                Math?.min(
                  ...[
                    Number(cost),
                    Number(caughtValue),
                    Number(helpValue),
                    Number(withNormValue),
                    Number(withoutNormValue),
                  ].filter(item => item !== 0),
                ),
              ),
          )
        : undefined,
    promotion: getPromotion(),
  };
};

export const mapFieldsToPayload = async (fields, location) => {
  const {
    number,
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
    winterFromIceNumber,
    sleepPlaces,
    forRest,
    aquazone,
    services,
    name,
  } = fields;

  return {
    locationId: location?.id,
    type: location?.type,
    number,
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
    place: place?.map?.(p => ({
      name: p,
      number:
        p === 'free' ? freeZoneNumber : p === 'winterFromIce' ? winterFromIceNumber : undefined,
    })),
    description,
    name,
    services,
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
