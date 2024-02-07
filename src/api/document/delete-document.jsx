import { request } from '@/helpers/api/request';

export const deleteDocument = async ({ id, body }) =>
  request({
    url: `document/${id}`,
    method: 'DELETE',
    data: body,
  });
