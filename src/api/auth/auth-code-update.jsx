import { request } from '../../helpers/api/request';

export const authCodeUpdate = async data => {
  const response = await request({
    url: `auth/code/update`,
    method: 'PUT',
    data,
  });
  return response;
};
