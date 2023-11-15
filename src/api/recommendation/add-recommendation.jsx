import { request } from '@/helpers/api/request';

export const addRecommendation = async (data) => {
  const response = await request({
    url: `recommendation`,   
    method: 'POST',
    data,
  });

  return response;
};
