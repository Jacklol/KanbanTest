import { request } from '@/helpers/api/request';

export const getAppeal = async () => {
  const response = await request({
    url: `appeal`,
    method: 'GET',
  });

  return response;
};
