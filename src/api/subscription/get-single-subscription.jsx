import { request } from '@/helpers/api/request';

export const getSingleSubscription = async ({ id }) => {
  
  const response = await request({
    url: `subscription/${id}`,
    method: 'GET',
  });

  return response;
};
