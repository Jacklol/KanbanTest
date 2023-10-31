import { request } from '@/helpers/api/request';

export const profileAuthCode = async () => {

  const response =   await request({
    url: `profile/authCode`,
    method: 'PATCH',
  });

  return response;
};

