import { request } from '../../helpers/api/request';

export const createFeedback = async data => {
  const response = await request({
    url: `event-to-profile-review`,
    method: 'POST',
    data,
  });

  return response;
};
