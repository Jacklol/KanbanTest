import { request } from '@helpers/api/request';

export const updateReservation = async ({ data, id }) => {
  const response = await request({
    url: `reservation/${id}`,
    headers: {
      'Access-Control-Allow-Credentials': 'true',
    },
    method: 'PATCH',
    data,
  });

  return response;
};
