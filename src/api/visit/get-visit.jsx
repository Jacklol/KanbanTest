import { request } from '@/helpers/api/request';

export const getVisit = async () => {
  const response = await request({
    url: `visit`,
    method: 'GET',
  });


  return response;
};
