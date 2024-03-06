import { request } from '../../helpers/api/request';

export const getEvents = async ({ profileId }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `event/all/owned`,
    method: 'GET',
    params: { profileId },
  });

  return response;
};
