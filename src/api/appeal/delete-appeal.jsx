import { request } from '@/helpers/api/request';

export const deleteAppeal = async ({ id }) => {
  const response = await request({
    url: `/api/appeal/${id}`,
    method: 'DELETE',
  });

  return response;
};
