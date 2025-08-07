import { request } from '../../helpers/api/request';

export const authCodeDelete = async data => {
  const response = await request({
    url: `auth/code/delete`,
    method: 'DELETE',
    data,
  });
  return response;
};
