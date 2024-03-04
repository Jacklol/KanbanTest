import { request } from '@/helpers/api/request';

export const cancelDelete = async ({ id }) => {
  const response = await request({
    url: `event/cancel-delete/${id}`,
    method: 'GET',
  });

  return response;
};
