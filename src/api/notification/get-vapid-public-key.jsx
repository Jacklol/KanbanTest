import { request } from '../../helpers/api/request';

export const getVapidPublicKey = async data =>
  // eslint-disable-next-line no-return-await
  await request({
    url: `push/public-key`,
    method: 'GET',
    data,
  });
