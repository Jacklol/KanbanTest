import { isWithinInterval } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';

import { isSectorSingleSelected } from '@/new-architecture/booking/components/filter/helpers';
import { IconsType, LocationTypes } from '@/new-architecture/booking/constants/types';

const isSectionHasPriceOnSomeTariff = (sectionPrices, selectedTariffType) =>
  sectionPrices.some(
    rate =>
      (rate.isCaught ||
        rate.isWithNorm ||
        rate.isWithoutNorm ||
        rate.isHelp ||
        rate.customRates.find(customRate => customRate.checked)) &&
      rate.type === selectedTariffType,
  );

const isSectionHasPrice = (sectionPrices, selectedTariffType) =>
  sectionPrices.some(rate => rate.type === selectedTariffType && rate.cost > 0);

const checkIsOpen = (sectionGroup, selectedLocations, zonedToday) => {
  const zonedStart = toZonedTime(sectionGroup.openStart, selectedLocations.timeZone);
  const zonedEnd = toZonedTime(sectionGroup.openEnd, selectedLocations.timeZone);
  return sectionGroup.isOpen && isWithinInterval(zonedToday, { start: zonedStart, end: zonedEnd });
};

const checkIsBlocked = (sectionGroup, selectedLocations, zonedToday) => {
  const zonedStart = toZonedTime(sectionGroup.blockStart, selectedLocations.timeZone);
  const zonedEnd = toZonedTime(sectionGroup.blockEnd, selectedLocations.timeZone);

  return (
    sectionGroup.isBlocked && isWithinInterval(zonedToday, { start: zonedStart, end: zonedEnd })
  );
};

const parseSectionsByPrice = (allSections, selectedLocations, selectedTariffType, locationType) =>
  allSections
    ?.map(section => {
      const sectionPrices = selectedLocations?.prices?.find(
        price => price?.id === section?.priceId,
      ).rates;
      const parsedSection = { ...section, rates: sectionPrices };
      const isFishingAndHasPriceOnSomeTariff =
        locationType === LocationTypes.FISHING &&
        isSectionHasPriceOnSomeTariff(sectionPrices, selectedTariffType);
      if (
        !selectedTariffType ||
        isFishingAndHasPriceOnSomeTariff ||
        isSectionHasPrice(sectionPrices, selectedTariffType)
      ) {
        return parsedSection;
      }
      return null;
    })
    .filter(Boolean);

const filterSectionsByAllowance = (allSections, selectedLocations) => {
  const zonedToday = toZonedTime(new Date(), selectedLocations?.timeZone);
  return allSections?.filter(section => {
    const allowanceGroup = selectedLocations?.allowanceSectionGroups.find(allowanceSectionGroup =>
      allowanceSectionGroup.sections.find(currentSection => currentSection.id === section.id),
    );
    if (allowanceGroup) {
      return (
        checkIsOpen(allowanceGroup, selectedLocations, zonedToday) &&
        !checkIsBlocked(allowanceGroup, selectedLocations, zonedToday)
      );
    }
  });
};

const isActiveElementType = (icon, iconFromPeriodArray) =>
  iconFromPeriodArray.find(item => item === icon.icon.props.type);

const conditionIconsShow = sections => {
  const allPlace = sections?.flatMap(({ place }) => place);
  const allPlaceNames = allPlace?.flatMap(({ name }) => name);
  const allServices = sections?.flatMap(({ services }) => services);
  const allObjects = sections?.flatMap(({ objects }) => objects);
  const allDirection = sections?.flatMap(({ direction }) => direction);

  return [
    ...(allObjects ?? []),
    ...(allPlaceNames ?? []),
    ...(allDirection ?? []),
    ...(allServices ?? []),
  ];
};

const checkAllowanceIsOpen = (icon, selectedLocations) => {
  const zonedToday = toZonedTime(new Date(), selectedLocations.timeZone);

  const sectionGroupsIsOpenFiltered = selectedLocations?.allowanceSectionGroups.filter(
    sectionGroup =>
      !checkIsBlocked(sectionGroup, selectedLocations, zonedToday) &&
      checkIsOpen(sectionGroup, selectedLocations, zonedToday),
  );

  const sectionsFromGroupsIsOpenFiltered = sectionGroupsIsOpenFiltered?.flatMap(
    ({ sections }) => sections,
  );

  return (
    !!icon?.conditions?.filter(condition =>
      conditionIconsShow(sectionsFromGroupsIsOpenFiltered)?.includes(condition),
    ).length > 0
  );
};

const isFound = (arrayConditions, conditions) => {
  if (conditions.length > 0) {
    const foundConditions = arrayConditions.some(condition => conditions.includes(condition));
    return !!foundConditions;
  }
  return false;
};

const isActive = (conditionsArray, includesConditionArray = [], conditions = []) => {
  if (includesConditionArray.length <= 0) {
    return isFound(conditionsArray, conditions);
  }
  if (includesConditionArray.length > 0) {
    return isFound(conditionsArray, conditions) && !isFound(includesConditionArray, conditions);
  }
  return false;
};

const isFoundElementType = (allSections, type) => !!allSections?.some(el => type.includes(el.type));

const getAvailableSections = (allSections, selectedLocations, iconFromPeriodArray, conditions) =>
  Object.entries(IconsType)
    .map(([key, value]) => ({ key, ...value }))
    .map(item => ({
      key: item.key,
      iconJsx: IconsType[item.key].icon,
      singleSelection: isSectorSingleSelected(item.key),
      active:
        isActiveElementType(IconsType[item.key], iconFromPeriodArray) &&
        isActive(
          IconsType[item.key].conditions,
          IconsType[item.key].conditionsUnInclude,
          conditions,
        ) &&
        checkAllowanceIsOpen(IconsType[item.key], selectedLocations),
      visible: isFoundElementType(allSections, IconsType[item.key].type),
    }))
    .filter(icon => icon.visible === true);

export {
  conditionIconsShow,
  filterSectionsByAllowance,
  getAvailableSections,
  parseSectionsByPrice,
};
