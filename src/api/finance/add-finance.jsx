import { request } from '@/helpers/api/request';

export const addFinance = async (data) => {
  const response = await request({
    url: `finance`,
    method: 'POST',
    data
  });

  return response;
};
