import { request } from '../../helpers/api/request';

export const getAPToken = async data =>
  await request({
    url: `sso/token`,
    method: 'POST',
    data,
  });
