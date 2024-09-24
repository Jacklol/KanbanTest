import { TypesIcon } from '@types/TypesIcon';

import { ObjectLocationTypes } from '@/new-architecture/booking/shared/icon-mode/object-location.type';

export const IconModeHelper = sector =>
  sector?.place?.includes?.(ObjectLocationTypes.FREE)
    ? TypesIcon.FREEZONEICON
    : sector?.place?.includes?.(ObjectLocationTypes.WINTER_FROM_ICE)
      ? TypesIcon.ICEICON
      : sector?.services?.includes?.(ObjectLocationTypes.BOAT) ||
          sector?.services?.includes?.(ObjectLocationTypes.MY_BOAT)
        ? TypesIcon.SHIPICON
        : sector?.services?.includes?.(ObjectLocationTypes.DINGHY) ||
            sector?.services?.includes?.(ObjectLocationTypes.MY_DINGHY)
          ? TypesIcon.BOATICON
          : sector?.services?.includes?.(ObjectLocationTypes.FISH_MAT)
            ? TypesIcon.FISHMATICON
            : sector?.services?.includes?.(ObjectLocationTypes.FISHING_ROD)
              ? TypesIcon.FISHINGRODICON
              : sector?.services?.includes?.(ObjectLocationTypes.SPINNING)
                ? TypesIcon.SPINNINGICON
                : sector?.services?.includes?.(ObjectLocationTypes.LANDING_NET)
                  ? TypesIcon.LANDINGNETICON
                  : sector?.services?.includes?.(ObjectLocationTypes.CAGE)
                    ? TypesIcon.CAGEICON
                    : sector?.services?.includes?.(ObjectLocationTypes.FLOAT)
                      ? TypesIcon.FLOATICON
                      : sector?.services?.includes?.(ObjectLocationTypes.INSTRUCTOR)
                        ? TypesIcon.INSTRUCTORICON
                        : sector?.services?.includes?.(ObjectLocationTypes.GRILL)
                          ? TypesIcon.GRILLICON
                          : sector?.watersideObject?.includes?.(ObjectLocationTypes.COTTAGE)
                            ? TypesIcon.COTTAGEICON
                            : sector?.watersideObject?.includes?.(ObjectLocationTypes.BATH)
                              ? TypesIcon.BATHICON
                              : sector?.watersideObject?.includes?.(ObjectLocationTypes.SAFARI)
                                ? TypesIcon.AWNINGICON
                                : sector?.watersideObject?.includes?.(ObjectLocationTypes.HOUSE) ||
                                    sector?.watersideObject?.includes?.(
                                      ObjectLocationTypes.ECO_HOUSE,
                                    ) ||
                                    sector?.watersideObject?.includes?.(ObjectLocationTypes.TRAILER)
                                  ? TypesIcon.HOUSEOBJECT
                                  : sector?.watersideObject?.includes?.(ObjectLocationTypes.ALCOVE)
                                    ? TypesIcon.ALCOVE
                                    : sector?.watersideObject?.includes?.(ObjectLocationTypes.TENT)
                                      ? TypesIcon.CANOPY
                                      : sector?.watersideObject?.includes?.(
                                            ObjectLocationTypes.HOTEL,
                                          )
                                        ? TypesIcon.HOTELICON
                                        : sector?.services?.find?.(i =>
                                              i?.startsWith?.(ObjectLocationTypes.LURE),
                                            )
                                          ? TypesIcon.LUREICON
                                          : TypesIcon.SHORE;

export default IconModeHelper;
