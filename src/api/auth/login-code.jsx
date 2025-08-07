import { request } from '../../helpers/api/request';

export const loginCode = async data => {
  const response = await request({
    url: `auth/login/code`,
    method: 'POST',
    data,
  });
  return response;
};
