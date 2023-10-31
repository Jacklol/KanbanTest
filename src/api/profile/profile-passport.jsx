import { request } from '@/helpers/api/request';

export const profilePassport = async () => {

  const response =   await request({
    url: `profile/passport`,
    method: 'PATCH',
  });

  return response;
};

