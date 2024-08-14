import { request } from '../../helpers/api/request';

export const createFeedback = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `event-to-profile-review`,
    method: 'POST',
    data,
  });

  return response;
};
