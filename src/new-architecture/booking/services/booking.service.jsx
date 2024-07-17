import { getObjectReservations, getReservationId } from '@api/booking';
import { getEvent } from '@api/event';
import { getLocations } from '@api/location';

export const getBooking = async ({ objectId, activeType, ticketId }) => {
  const [locations, object, objectReservations, reservationFromId] = await Promise.all([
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
    ticketId &&
      getReservationId({ id: ticketId })
        .then(({ data: { data } }) => data)
        .catch(error => console.error(error)),
  ]);

  return {
    ticketId,
    reservationFromId,
    locations,
    object,
    objectReservations,
  };
};
