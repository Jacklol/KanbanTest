import { request } from '@/helpers/api/request';

export const updateSubscription = async ({id}) => {
  const response = await request({
    url: `subscription/${id}`,
    method: 'PATCH',
  });

  return response;
};
