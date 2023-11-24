import { request } from '@/helpers/api/request';

export const search = async (data) => {
  const response = await request({
    url: `search?term=${data}`,
    method: 'GET',
  });
  return response;
};
