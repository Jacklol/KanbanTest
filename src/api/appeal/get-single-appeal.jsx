import { request } from '@/helpers/api/request';

export const getSingleAppeal = async ({ id }) => {
  const response = await request({
    url: `/api/appeal/${id}`,
    method: 'GET',
  });

  return response;
};
