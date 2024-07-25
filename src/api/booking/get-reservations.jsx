import { request } from '../../helpers/api/request';

export const getReservations = async () => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    headers: {
      'Access-Control-Allow-Credentials': 'true',
    },
    url: `reservations`,
  });

  return response;
};
