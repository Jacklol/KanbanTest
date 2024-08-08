import { request } from '@helpers/api/request';

export const getIsBookingAvailable = ({ id }) =>
  request({
    method: 'GET',
    headers: {
      'Access-Control-Allow-Credentials': 'true',
    },
    url: `object/${id}/available`,
  });
