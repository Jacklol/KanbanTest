import { request } from '../../helpers/api/request';

export const getObjectReservations = async ({ id }) => {
  const response = await request({
    headers: {
      'Access-Control-Allow-Credentials': 'true',
    },
    url: `object/${id}/reservations`,
  });

  return response;
};
