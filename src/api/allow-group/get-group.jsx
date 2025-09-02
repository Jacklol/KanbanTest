// UNUSED CODE
import { request } from '../../helpers/api/request';

export const getGroup = async ({ id }) => {
  const response = await request({
    url: `section-allowance/location/${id}`,
    method: 'GET',
  });

  return response;
};
