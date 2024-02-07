import { request } from '@/helpers/api/request';

export const getObjectFeedbackNoAuth = async (data) => {
  const response = await request({
    url: `event-review/public`,
    method: 'GET',
    params: { eventId: data.id },
  });
  return response;
};
