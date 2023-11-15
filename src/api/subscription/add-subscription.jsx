import { request } from '@/helpers/api/request';

export const addSubscription = async (data) => {
  const response = await request({
    url: `subscription`,
    method: 'POST',
    data,
  });

  return response;
};
