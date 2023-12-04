import { request } from '@/helpers/api/request';

export const addHistory = async (data) => {
  const response = await request({
    url: `history`,
    method: 'POST',
    data
  });

  return response;
};
