import { request } from '../../helpers/api/request';

export const authCodeUpdate = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `auth/code/update`,
    method: 'PUT',
    data,
  });
  return response;
};
