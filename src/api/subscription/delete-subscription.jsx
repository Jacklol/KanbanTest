import { request } from '@/helpers/api/request';

export const deleteSubscription = async ({ id }) => {
  
  const response = await request({
    url: `subscription/${id}`,
    method: 'DELETE',
  });

  return response;
};
