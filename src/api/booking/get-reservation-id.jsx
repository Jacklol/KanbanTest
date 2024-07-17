import { request } from '../../helpers/api/request';

export const getReservationId = async ({ id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    headers: {
      'Access-Control-Allow-Credentials': 'true',
    },
    url: `reservation/${id}`,
  });

  return response;
};
