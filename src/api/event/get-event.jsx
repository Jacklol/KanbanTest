import { request } from '@/helpers/api/request';

export const getEvent = async (data) => {
  const response = await request({
    url: `event/${data.id}`,
    method: 'GET',
  });
  return response;
};
