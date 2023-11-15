import { request } from '@/helpers/api/request';

export const addDocument = async (data) => {
  const response = await request({
    url: `document`,
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    method: 'PATCH',
    data,
  });

  return response;
};
