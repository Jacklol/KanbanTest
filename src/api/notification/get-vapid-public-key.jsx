import { request } from '../../helpers/api/request';

export const getVapidPublicKey = async data =>
   
  await request({
    url: `push/public-key`,
    method: 'GET',
    data,
  });
