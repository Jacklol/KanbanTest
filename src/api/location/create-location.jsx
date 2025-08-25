import { request } from '../../helpers/api/request';

export const createLocation = async data => {
  const response = await request({
    url: `location`,
    method: 'POST',
    data,
  });

  return response;
};
