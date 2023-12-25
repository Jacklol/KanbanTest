import { request } from '@/helpers/api/request';

export const addEvent = async (data) => {
  const response = await request({
    url: `event/create`,
    method: 'POST',
    data,
  });

  return response;
};
