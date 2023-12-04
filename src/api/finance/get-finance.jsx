import { request } from '@/helpers/api/request';

export const getFinance = async () => {
  const response = await request({
    url: `finance`,
    method: 'GET',
  });

  return response;
};
