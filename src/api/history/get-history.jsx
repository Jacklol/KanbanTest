import { request } from '@/helpers/api/request';

export const getHistory = async () => {
  const response = await request({
    url: `history`,
    method: 'GET',
  });

  return response;
};
