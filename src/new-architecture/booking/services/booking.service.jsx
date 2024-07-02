import { getObjectReservations } from '@api/booking';
import { getEvent } from '@api/event';
import { getLocations } from '@api/location';

export const getBooking = async ({ objectId, activeType, ticketId }) => {
  const [locations, object, objectReservations] = await Promise.all([
    getLocations({ id: objectId })
      .then(({ data }) => data)
      .catch(error => {
        console.error(error);
      }),
    getEvent({ id: objectId })
      .then(({ data }) => data)
      .catch(error => {
        console.error(error);
      }),
    getObjectReservations({ id: objectId })
      .then(({ data }) => data)
      .catch(error => {
        console.error(error);
      }),
  ]);

  // TODO: get tiketData from server use ticketId

  return {
    ticketId,
    locations,
    object,
    objectReservations,
  };
};
