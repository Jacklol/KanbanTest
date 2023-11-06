import { request } from '@/helpers/api/request';

export const authRefresh = async () => {
  const response =  await request({
    url: `auth/refresh`,
    method: 'GET',

  })

  console.log('response777 authRefresh', response)
  return response;
};
