import { request } from '@/helpers/api/request';

export const addAppeal = async (data) => {
  const response = await request({
    url: `appeal`,
    method: 'POST',
    data
  });

  return response;
};
