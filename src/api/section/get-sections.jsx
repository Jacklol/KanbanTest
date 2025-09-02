import { request } from '../../helpers/api/request';

export const getSections = async ({ id }) => {
  const response = await request({
    url: `section/location/${id}`,
    method: 'GET',
  });

  return response;
};
