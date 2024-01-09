import { request } from '../../helpers/api/request';

export const getGroup = async ({ id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `section-group/location/${id}`,
    method: 'GET',
  });

  return response;
};
