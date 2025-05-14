import { IconsType, LocationTypes } from '@/new-architecture/booking/constants/types';
import iconModeHelper from '@/new-architecture/booking/shared/icon-mode/icon-mode-helper';
import { placeTypes } from '@/new-architecture/constants/types';
import { mapSectorToFields } from '@/new-architecture/profile/offers/helpers/sector.helpers';

const sectorHasFilterDataTariff = (section, filterData, locationSelected) => {
  if (locationSelected?.type === LocationTypes.FISHING) {
    const isRateMatching = (rate, configValue, property) => rate?.[property] === configValue;

    const rate = section?.rates.find(item => item.type === filterData?.seletedTariff?.type);

    if (filterData?.configTariff?.isCaughtValue) {
      return isRateMatching(rate, filterData?.configTariff?.isCaughtValue, 'isCaught');
    }

    if (filterData?.configTariff?.withNorm) {
      return isRateMatching(rate, filterData?.configTariff?.withNorm, 'isWithNorm');
    }

    if (filterData?.configTariff?.withoutNorm) {
      return isRateMatching(rate, filterData?.configTariff?.withoutNorm, 'isWithoutNorm');
    }

    if (filterData?.configTariff?.custumTarifData instanceof Object) {
      return (
        section?.rates.find(item => item.type === filterData?.seletedTariff?.type)?.customRates
          .length >
          0 ===
        filterData?.configTariff?.custumTarifData.checked
      );
    }
  }

  return true;
};

const isSectorFound = (
  section,
  element,
  sectorConditions,
  locations,
  selectedLocationId,
  filterData,
) => {
  let sectorFound = false;

  if (sectorConditions.length === 1 && element === IconsType.SHORE.icon.props.type) {
    if (
      sectorConditions.length === 1 &&
      (sectorConditions[0] === placeTypes.BRIDGE ||
        sectorConditions[0] === placeTypes.PONTOON ||
        sectorConditions[0] === placeTypes.ENGLISH ||
        sectorConditions[0] === placeTypes.WILD)
    ) {
      sectorFound = true;
    }
  } else {
    const icon = iconModeHelper(mapSectorToFields(section, locations, selectedLocationId));

    sectorFound = !!filterData?.activeFilters.find(activeItem => activeItem === icon);
  }

  return sectorFound;
};

const getSectorSelectedInFilter = (
  filterData,
  selectedSections,
  locations,
  selectedLocationId,
  locationSelected,
) => {
  // eslint-disable-next-line no-restricted-syntax
  for (const element of filterData.activeFilters) {
    // eslint-disable-next-line no-restricted-syntax
    for (const section of selectedSections) {
      const allPlace = section.place;
      const allPlaceNames = allPlace?.flatMap(({ name }) => name);

      const sectorConditions = [
        ...(section.objects ?? []),
        ...(allPlaceNames ?? []),
        ...(section.direction ?? []),
        ...(section.services ?? []),
      ];
      if (
        sectorHasFilterDataTariff(section, filterData, locationSelected) &&
        isSectorFound(section, element, sectorConditions, locations, selectedLocationId, filterData)
      ) {
        return { ...section, watersideObject: section?.objects };
      }
    }
  }
  return null;
};

export { getSectorSelectedInFilter, isSectorFound, sectorHasFilterDataTariff };
