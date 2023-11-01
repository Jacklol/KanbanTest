import { request } from '@/helpers/api/request';

export const deleteProfile = async () => {

  const response =   await request({
    url: `profile`,
    method: 'DELETE',
  });

  return response;
};

