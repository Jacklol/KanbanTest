import { request } from '@/helpers/api/request';

export const deleteDeparture = async ({ id, body }) =>
  request({
    url: `departure/${id}`,
    method: 'DELETE',
    data: body,
  });
