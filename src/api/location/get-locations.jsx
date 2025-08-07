import { request } from '../../helpers/api/request';

export const getLocations = async ({ id }) => {
  const response = await request({
    url: `location/event/${id}`,
    method: 'GET',
  });

  return response;
};
