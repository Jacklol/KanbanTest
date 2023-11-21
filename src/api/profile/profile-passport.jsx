import { request } from '@/helpers/api/request';

export const profilePassport = async (data) => {

  const response =   await request({
    url: `profile/passport`,
    method: 'PUT',
    data
  });

  return response;
};

