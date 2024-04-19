import { request } from '@/helpers/api/request';

export const blockEventAdmin = async ({ eventAdminId, data }) =>
  request({
    url: `event-admin/${eventAdminId}`,
    method: 'PUT',
    data,
  });
