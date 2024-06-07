import { getEvent } from '@api/event';
import { getLocations } from '@api/location';

export const getBooking = async ({ objectId, activeType }) => {
  const [locations, object] = await Promise.all([
    getLocations({ id: objectId }).then(({ data }) => data),
    getEvent({ id: objectId }).then(({ data }) => data),
  ]);

  return {
    locations,
    object,
  };
};
