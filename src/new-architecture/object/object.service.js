/* eslint-disable security/detect-object-injection */
/* eslint-disable no-restricted-syntax */
import { getIsBookingAvailable } from '@api/booking/is-available';
import { getEvent } from '../../api/event';
import { getLocations } from '../../api/location';

export const getObject = async ({ objectId }) => {
  const [locations, object, availableData] = (
    await Promise.allSettled([
      getLocations({ id: objectId }),
      getEvent({ id: objectId }),
      getIsBookingAvailable({ id: objectId }),
    ])
  )
    // eslint-disable-next-line unicorn/no-await-expression-member
    .map(item => item?.value?.data); // TODO: current object

  if (typeof object === 'object') {
    object.available = availableData?.data?.available || false;
  }

  // Inject sectors for each location with their group
  const injectedLocations = await Promise.all(
    locations?.map?.(location => ({
      ...location,
      sections: location?.sections?.map?.(sector => ({
        ...sector,
        priceGroup: location?.sectionGroups?.find?.(({ id }) => id === sector?.sectionGroupId),
        accessGroup: location?.allowanceSectionGroups?.find?.(
          ({ id }) => id === sector?.sectionAllowanceGroupId,
        ),
      })),
    })),
  );

  return {
    locations: injectedLocations,
    selectedLocation: injectedLocations[0],
    object,
  };
};
