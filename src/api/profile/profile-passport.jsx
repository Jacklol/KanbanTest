import { request } from '@/helpers/api/request';

export const profilePassport = async () => {

  const response =   await request({
    url: `profile/passport`,
    method: 'PUT',
  });

  return response;
};

