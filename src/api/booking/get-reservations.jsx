import { request } from '../../helpers/api/request';

export const getReservations = async () => {
  const response = await request({
    headers: {
      'Access-Control-Allow-Credentials': 'true',
    },
    url: `reservations`,
  });

  return response;
};
