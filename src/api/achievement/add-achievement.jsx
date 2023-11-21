import { request } from '@/helpers/api/request';

export const addAchievement = async (data) => {
  const response = await request({
    url: `achievement`,
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    method: 'PATCH',
    data,
  });

  return response;
};
