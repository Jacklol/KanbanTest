import { request } from '../../helpers/api/request';

export const refresh = async data => {
  await request({
    url: `auth/refresh`,
    method: 'GET',
    data,
  });
};
