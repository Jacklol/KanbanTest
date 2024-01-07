import { request } from '../../helpers/api/request';

export const getSectors = async ({ id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `sectors/${id}`,
    method: 'GET',
  });

  return response;
};
