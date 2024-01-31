import { request } from '../../helpers/api/request';

export const getSections = async ({ id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `section/location/${id}`,
    method: 'GET',
  });

  return response;
};
