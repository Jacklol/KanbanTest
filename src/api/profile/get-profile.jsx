import { request } from '@/helpers/api/request';

export const getProfile = async () => {

  const response =   await request({
    url: `profile`,
    method: 'GET',
  });



  return response;
};

