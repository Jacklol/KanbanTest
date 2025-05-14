import { request } from '@/helpers/api/request';

export const cancelDelete = async ({ id }) =>
  request({
    url: `event/cancel-delete/${id}`,
    method: 'GET',
  });
