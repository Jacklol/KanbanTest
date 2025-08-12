import { request } from '../../helpers/api/request';

export const getReservation = async ({ id }) => {
  const response = await request({
    headers: {
      'Access-Control-Allow-Credentials': 'true',
    },
    url: `reservation/${id}`,
  });

  return response;
};
