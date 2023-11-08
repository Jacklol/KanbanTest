import { request } from '@/helpers/api/request';

export const deleteImage = async ({ id }) => {
  const response = await request({
    url: `image/${id}`,
    method: 'DELETE',
  });

  return response;
};
