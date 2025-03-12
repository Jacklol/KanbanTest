import { useMemo } from 'react';

import { INITIAL_STATE } from '../../constants';

export const arrayToObject = arr =>
  arr === undefined || arr?.length === 0
    ? undefined
    : Array?.isArray(arr)
      ? Object.assign(...arr.map(k => ({ [k]: true })))
      : { [arr]: true };

export const objectToArray = obj =>
  Object?.keys(obj)?.filter(key => key !== 'id' && key !== 'number');

export const mapSectorToFields = (sector, locations, selectedLocationId) => {
  const def = INITIAL_STATE?.sectorFields;
  const location = locations?.find(loc => loc.id === selectedLocationId);

  const parsePercentage = value => Number(value.slice(0, -1));

  const getPromotion = () => {
    const promotionRecord = location?.promotions?.find(promo =>
      promo.sections?.some(section => section.id === sector?.id),
    );
    const rates = promotionRecord?.rates;
    if (!rates) return 0;

    console.log('rates', rates);

    return rates.reduce((promo, pr) => {
      const values = [
        pr.isCaught && pr.caughtValue && pr.caughtValue !== '0 %'
          ? parsePercentage(pr.caughtValue)
          : 0,
        pr.isWithNorm && pr.withNormValue && pr.withNormValue !== '0 %'
          ? parsePercentage(pr.withNormValue)
          : 0,
        pr.isWithoutNorm && pr.withoutNormValue && pr.withoutNormValue !== '0 %'
          ? parsePercentage(pr.withoutNormValue)
          : 0,
        pr.cost && pr.cost !== '0 %' ? parsePercentage(pr.cost) : 0,
        ...(pr.customRates
          ? pr.customRates.map(cr =>
              cr.checked && cr.value !== '0 %' ? parsePercentage(cr.value) : 0,
            )
          : []),
      ];

      console.log('values', values);

      return Math.max(promo, ...values);
    }, 0);
  };

  const calculatePrice = () => {
    const priceRecord = location?.prices?.find(price =>
      price.sections?.some(section => section.id === sector?.id),
    );
    if (!priceRecord) return;

    const validRates = priceRecord.rates.filter(rate => {
      const { cost, caughtValue, helpValue, withNormValue, withoutNormValue, customRates } = rate;
      return (
        cost ||
        caughtValue ||
        helpValue ||
        withNormValue ||
        withoutNormValue ||
        (customRates && customRates.some(item => item.checked))
      );
    });
    if (validRates.length === 0) return;

    const rateValues = validRates.map(rate => {
      const {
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
      } = rate;

      const baseCost = location.type !== 'FISHING' && cost ? Number(cost) : 0;
      const values = [baseCost];

      if (isCaught && caughtValue) values.push(Number(caughtValue) + Number(cost));
      // if (isHelp && helpValue) values.push(Number(helpValue) + Number(cost));
      if (isWithNorm && withNormValue) values.push(Number(withNormValue) + Number(cost));
      if (isWithoutNorm && withoutNormValue) values.push(Number(withoutNormValue) + Number(cost));
      if (customRates) {
        const customValues = customRates
          .filter(item => item.checked)
          .map(cr => Number(cr.value) + Number(cost));
        if (customValues.length > 0) values.push(Math.min(...customValues));
      }
      return Math.min(...values.filter(v => v !== 0));
    });

    return Math.min(...rateValues);
  };

  const calculateDiscount = () => {
    const discountRecord = location?.discounts?.find(discount =>
      discount.sections?.some(section => section.id === sector?.id),
    );
    if (!discountRecord) return;

    const validRates = discountRecord.rates.filter(rate => {
      const { cost, caughtValue, helpValue, withNormValue, withoutNormValue } = rate;
      return cost || caughtValue || helpValue || withNormValue || withoutNormValue;
    });

    if (validRates.length === 0) return;

    const rateValues = validRates
      .map(rate => {
        const {
          cost,
          caughtValue,
          withNormValue,
          withoutNormValue,
          isCaught,
          isWithNorm,
          isWithoutNorm,
        } = rate;

        console.log({
          cost,
          caughtValue,
          withNormValue,
          withoutNormValue,
          isCaught,
          isWithNorm,
          isWithoutNorm,
        });

        const values = [
          Number(cost?.replace('%', '')) || 0,
          Number(isCaught ? caughtValue?.replace('%', '') : 0) || 0,
          Number(isWithNorm ? withNormValue?.replace('%', '') : 0) || 0,
          Number(isWithoutNorm ? withoutNormValue?.replace('%', '') : 0) || 0,
        ].filter(val => val > 0 && Number.isFinite(val));

        if (values.length > 0) return Math.min(...values);
      })
      .filter(Boolean);

    return rateValues.length === 0 ? 0 : Math.min(...rateValues);
  };

  return {
    ...def,
    id: sector?.id,
    facilities: sector?.conveniences?.map(({ name }) => name) ?? def?.facilities,
    facilitiesRaw: sector?.conveniences?.length > 0 ? sector.conveniences : [],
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
    place: sector?.place?.map(({ name }) => name) ?? def?.place,
    objectType: sector?.objectType ? objectToArray(sector?.objectType)[0] : def?.objectType,
    objectTypeRaw: sector?.objectType,
    sleepPlaces:
      sector?.conveniences?.find(({ name }) => name === 'bed')?.number ?? def?.sleepPlaces,
    capacityNumber: sector?.objectType?.number ?? def?.capacityNumber,
    freeZoneNumber:
      sector?.place?.find(({ name }) => name === 'free')?.number ?? def?.freeZoneNumber,
    winterFromIceNumber:
      sector?.place?.find(({ name }) => name === 'winterFromIce')?.number ??
      def?.winterFromIceNumber,
    photos:
      sector?.images
        ?.sort((a, b) => a.priority - b.priority)
        ?.map(({ url }, index) => ({
          src: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${url}`,
          first: index === 0,
        })) ?? def?.photos,
    schemas:
      sector?.schemas
        ?.sort((a, b) => a.priority - b.priority)
        ?.map(({ url }) => ({
          src: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${url}`,
        })) ?? def?.schemas,
    price: calculatePrice(),
    discount: calculateDiscount(),
    promotion: getPromotion(),
    sectionAllowance: location?.allowanceSectionGroups?.find(
      item => item.id === sector?.sectionAllowanceGroupId,
    ),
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
