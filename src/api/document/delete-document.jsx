import { request } from '@/helpers/api/request';

export const deleteDocument = async ({ id }) =>
  request({
    url: `document/${id}`,
    method: 'DELETE',
  });
