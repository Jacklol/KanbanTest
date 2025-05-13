import { TypesIcon } from '@types/TypesIcon';

import { ObjectLocationTypes } from '@/new-architecture/booking/shared/icon-mode/object-location.type';

export const IconModeHelper = sector => {
  if (sector?.place?.includes?.(ObjectLocationTypes.FREE)) {
    return TypesIcon.FREEZONEICON;
  }

  if (sector?.place?.includes?.(ObjectLocationTypes.WINTER_FROM_ICE)) {
    return TypesIcon.ICEICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.MY_BOAT)) {
    return TypesIcon.BOATICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.BOAT)) {
    return TypesIcon.RENTBOATICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.MY_DINGHY)) {
    return TypesIcon.SHIPICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.DINGHY)) {
    return TypesIcon.RENTSHIPICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.FISH_MAT)) {
    return TypesIcon.FISHMATICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.FISHING_ROD)) {
    return TypesIcon.FISHINGRODICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.SPINNING)) {
    return TypesIcon.SPINNINGICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.LANDING_NET)) {
    return TypesIcon.LANDINGNETICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.CAGE)) {
    return TypesIcon.CAGEICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.FLOAT)) {
    return TypesIcon.FLOATICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.INSTRUCTOR)) {
    return TypesIcon.INSTRUCTORICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.GRILL)) {
    return TypesIcon.GRILLICON;
  }

  if (sector?.watersideObject?.includes?.(ObjectLocationTypes.COTTAGE)) {
    return TypesIcon.COTTAGEICON;
  }

  if (sector?.watersideObject?.includes?.(ObjectLocationTypes.BATH)) {
    return TypesIcon.BATHICON;
  }

  if (sector?.watersideObject?.includes?.(ObjectLocationTypes.SAFARI)) {
    return TypesIcon.AWNINGICON;
  }

  if (
    sector?.watersideObject?.includes?.(ObjectLocationTypes.HOUSE) ||
    sector?.watersideObject?.includes?.(ObjectLocationTypes.ECO_HOUSE) ||
    sector?.watersideObject?.includes?.(ObjectLocationTypes.TRAILER)
  ) {
    return TypesIcon.HOUSEOBJECT;
  }

  if (sector?.watersideObject?.includes?.(ObjectLocationTypes.ALCOVE)) {
    return TypesIcon.ALCOVE;
  }

  if (sector?.watersideObject?.includes?.(ObjectLocationTypes.TENT)) {
    return TypesIcon.CANOPY;
  }

  if (sector?.watersideObject?.includes?.(ObjectLocationTypes.HOTEL)) {
    return TypesIcon.HOTELICON;
  }

  if (sector?.services?.find?.(i => i?.startsWith?.(ObjectLocationTypes.LURE))) {
    return TypesIcon.LUREICON;
  }

  return TypesIcon.SHORE;
};

export default IconModeHelper;
