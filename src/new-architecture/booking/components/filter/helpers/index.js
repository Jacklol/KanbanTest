import { get } from 'lodash/object';

const isSectorSingleSelected = sectorKey => sectorKey === 'FREEZONEICON' || sectorKey === 'ICEICON';

const getMaxValueInObjectsArray = (array, propertyKey) =>
  array?.reduce(
    (prev, current) =>
      prev > Number(get(current, propertyKey) || '0')
        ? prev
        : Number(get(current, propertyKey) || '0'),
    0,
  );

export { getMaxValueInObjectsArray, isSectorSingleSelected };
