import { getObjectReservations, getReservationId } from '@api/booking';
import { getEvent } from '@api/event';
import { getLocations } from '@api/location';
import { getProfile } from '@/api/profile';

export const getBooking = async ({ objectId, activeType, ticketId }) => {
  const [locations, object, objectReservations, reservationFromId, user] = await Promise.all([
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
    getProfile()
      .then(({ data }) => data)
      .catch(error => console.error(error)),
  ]);

  return {
    ticketId,
    reservationFromId,
    locations,
    object,
    objectReservations,
    user,
  };
};
