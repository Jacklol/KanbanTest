import { request } from '@/helpers/api/request';

export const profile = async () => {

  const response =   await request({
    url: `profile`,
    method: 'GET',
  });
  console.log('response', response)
  return response;
};

