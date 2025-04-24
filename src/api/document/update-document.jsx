import { request } from '@/helpers/api/request';

export const updateDocument = async ({ data, id }) =>
  request({
    url: `document/${id}`,
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    method: 'PATCH',
    data,
  });
