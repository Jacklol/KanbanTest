import { getEvent } from '@api/event';
import { getLocations } from '@api/location';

export const getBookingObject = async ({ objectId, activeType }) => {
  const [locations, object] = await Promise.allSettled([
    getLocations({ id: objectId }),
    getEvent({ id: objectId }),
  ]);

  return {
    locations,
    object,
  };
};

export const getBooking = async ({ objectId }) => {
  const object = await getBookingObject({ objectId });

  return {
    object,
  };
};
