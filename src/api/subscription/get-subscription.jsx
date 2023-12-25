import { request } from '@/helpers/api/request';

export const getSubscription = async () => {
  const response = await request({
    url: `subscription`,
    method: 'GET',
  });

  return response;
};
