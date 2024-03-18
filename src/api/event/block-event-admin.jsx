import { request } from '@/helpers/api/request';

export const blockEventAdmin = async ({eventAdminId, data}) => {
  const response = await request({
    url: `event-admin/${eventAdminId}`,
    method: 'PUT',
    data
  });

  return response;
};
