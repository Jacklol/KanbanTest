import { request } from '../../helpers/api/request';

export const getLocations = async ({ id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `location/event/${id}`,
    method: 'GET',
  });

  return response;
};
