import { request } from '@/helpers/api/request';

export const deleteAppeal = async ({ id }) => {
  const response = await request({
    url: `appeal/${id}`,
    method: 'DELETE',
  });

  return response;
};
