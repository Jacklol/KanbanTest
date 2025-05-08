import { request } from '@/helpers/api/request';

export const addDocument = async ({ data, id }) =>
  request({
    url: `document/${id}`,
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    method: 'POST',
    data,
  });
