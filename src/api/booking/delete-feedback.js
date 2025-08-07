import { request } from '@/helpers/api/request';

export const deleteFeedback = async data => {
  const response = await request({
    url: `event-to-profile-review`,
    method: 'DELETE',
    data,
  });
  return response;
};
