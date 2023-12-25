import { request } from '@/helpers/api/request';

export const addDeparture = async (data) => {
  const response = await request({
    url: `departure`,
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    method: 'PUT',
    data,
  });

  return response;
};
