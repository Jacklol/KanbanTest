import { getEvent } from '@api/event';
import { getLocations } from '@api/location';

export const getBooking = async ({ objectId, activeType, ticketId }) => {
  if (objectId) {
    const [locations, object] = await Promise.all([
      getLocations({ id: objectId }).then(({ data }) => data),
      getEvent({ id: objectId }).then(({ data }) => data),
    ]);
    return {
      locations,
      object,
    };
  }

  if (!objectId) {
    return {
      ticketId,
    };
  }
};
