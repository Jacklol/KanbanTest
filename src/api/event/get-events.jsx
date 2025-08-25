import { request } from '../../helpers/api/request';

export const getEvents = async ({ profileId }) => {
  const response = await request({
    url: `event/all/owned`,
    method: 'GET',
    params: { profileId },
  });

  return response;
};
