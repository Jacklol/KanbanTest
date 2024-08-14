// eslint-disable-next-line import/no-unresolved
import { request } from '@/helpers/api/request';

export const deleteFeedback = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `event-to-profile-review`,
    method: 'DELETE',
    data,
  });
  return response;
};
