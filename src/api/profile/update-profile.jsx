import { request } from '@/helpers/api/request';

export const updateProfile = async () => {

  const response =   await request({
    url: `profile`,
    method: 'PATCH',
  });

  return response;
};

