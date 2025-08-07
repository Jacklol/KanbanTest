import { request } from '@/helpers/api/request';

export const addAchievement = async ({ data, id }) => {
  const response = await request({
    url: `achievement/${id}`,
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    method: 'PATCH',
    data,
  });

  return response;
};
