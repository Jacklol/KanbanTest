// eslint-disable-next-line import/no-unresolved
import { getObjectReservations, getReservationId, getReservations } from '@api/booking';
import { getEvent } from '@api/event';
import { getLocations } from '@api/location';
import { getProfile } from '@/api/profile';

export const getBooking = async ({ objectId, activeType, ticketId }) => {
  const [locations, object, objectReservations, reservationFromId, reservations, user] =
    await Promise.all([
      objectId &&
        getLocations({ id: objectId })
          .then(({ data }) => data)
          .catch(error => {
            console.error(error);
          }),
      objectId &&
        getEvent({ id: objectId })
          .then(({ data }) => data)
          .catch(error => {
            console.error(error);
          }),
      objectId &&
        getObjectReservations({ id: objectId })
          .then(({ data }) => data)
          .catch(error => {
            console.error(error);
          }),
      ticketId &&
        getReservationId({ id: ticketId })
          .then(({ data: { data } }) => data)
          .catch(error => console.error(error)),
      getReservations()
        .then(({ data: { data } }) => data)
        .catch(error => console.error(error)),
      getProfile()
        .then(({ data }) => data)
        .catch(error => console.error(error)),
    ]);
  console.log('user', user);
  return {
    activeType,
    ticketId,
    reservationFromId,
    reservations,
    locations,
    object,
    objectReservations,
    user,
  };
};
