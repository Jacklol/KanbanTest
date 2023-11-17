import { request } from '@/helpers/api/request';

export const authCode = async ({
  authCode
}) => {
  const response =   await request({
    url: `profile/authCode`,
    method: 'PUT',
    /* data: {
      authCode,
    } */
  });

  return response;
};

