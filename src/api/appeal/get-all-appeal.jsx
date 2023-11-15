import { request } from '@/helpers/api/request';

export const getAllAppeal = async () => {
  const response = await request({
    url: `appeal/all`,
    method: 'GET',
  });

  return response;
};
