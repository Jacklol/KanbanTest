import { request } from '@/helpers/api/request';

export const getObjectFeedback = async ( ) => {
  const response = await request({
    url: `event-review`,
    method: 'GET',
  });

  return response;
};
