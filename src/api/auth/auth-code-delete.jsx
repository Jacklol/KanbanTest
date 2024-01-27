import { request } from '../../helpers/api/request';

export const authCodeDelete = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `auth/code/delete`,
    method: 'DELETE',
    data,
  });
  return response;
};
