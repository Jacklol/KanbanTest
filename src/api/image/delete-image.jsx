import { request } from '@/helpers/api/request';

export const deleteImage = async ({ id }) =>
  request({
    url: `image/${id}`,
    method: 'DELETE',
  });
