import { request } from '@/helpers/api/request';

export const addDocument = async ({data, id}) => {
  const response = await request({
    url: `document/${id}`,
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    method: 'PUT',
    data,
  });

  return response;
};
