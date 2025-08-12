import { TypesIcon } from '@types/TypesIcon';

import { ObjectLocationTypes } from '@/new-architecture/booking/shared/icon-mode/object-location.type';

export const IconModeHelper = sector => {
  if (sector?.place?.includes?.(ObjectLocationTypes.FREE)) {
    return TypesIcon.FREE_ZONE_ICON;
  }

  if (sector?.place?.includes?.(ObjectLocationTypes.WINTER_FROM_ICE)) {
    return TypesIcon.ICE_ICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.MY_BOAT)) {
    return TypesIcon.BOAT_ICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.BOAT)) {
    return TypesIcon.RENT_BOAT_ICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.MY_DINGHY)) {
    return TypesIcon.SHIP_ICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.DINGHY)) {
    return TypesIcon.RENT_SHIP_ICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.FISH_MAT)) {
    return TypesIcon.FISH_MAT_ICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.FISHING_ROD)) {
    return TypesIcon.FISHING_ROD_ICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.SPINNING)) {
    return TypesIcon.SPINNING_ICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.LANDING_NET)) {
    return TypesIcon.LANDING_NET_ICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.CAGE)) {
    return TypesIcon.CAGE_ICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.FLOAT)) {
    return TypesIcon.FLOAT_ICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.INSTRUCTOR)) {
    return TypesIcon.INSTRUCTOR_ICON;
  }

  if (sector?.services?.includes?.(ObjectLocationTypes.GRILL)) {
    return TypesIcon.GRILL_ICON;
  }

  if (sector?.watersideObject?.includes?.(ObjectLocationTypes.COTTAGE)) {
    return TypesIcon.COTTAGE_ICON;
  }

  if (sector?.watersideObject?.includes?.(ObjectLocationTypes.BATH)) {
    return TypesIcon.BATH_ICON;
  }

  if (sector?.watersideObject?.includes?.(ObjectLocationTypes.SAFARI)) {
    return TypesIcon.AWNING_ICON;
  }

  if (
    sector?.watersideObject?.includes?.(ObjectLocationTypes.HOUSE) ||
    sector?.watersideObject?.includes?.(ObjectLocationTypes.ECO_HOUSE) ||
    sector?.watersideObject?.includes?.(ObjectLocationTypes.TRAILER)
  ) {
    return TypesIcon.HOUSE_OBJECT;
  }

  if (sector?.watersideObject?.includes?.(ObjectLocationTypes.ALCOVE)) {
    return TypesIcon.ALCOVE;
  }

  if (sector?.watersideObject?.includes?.(ObjectLocationTypes.TENT)) {
    return TypesIcon.CANOPY;
  }

  if (sector?.watersideObject?.includes?.(ObjectLocationTypes.HOTEL)) {
    return TypesIcon.HOTEL_ICON;
  }

  if (sector?.services?.find?.(i => i?.startsWith?.(ObjectLocationTypes.LURE))) {
    return TypesIcon.LURE_ICON;
  }

  return TypesIcon.SHORE;
};

export default IconModeHelper;
