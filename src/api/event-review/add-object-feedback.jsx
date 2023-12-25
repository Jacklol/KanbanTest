import { request } from '@/helpers/api/request';

export const addObjectFeedback = async (data) => {
  const response = await request({
    url: `event-review`,
    method: 'POST',
    data,
  });

  return response;
};
