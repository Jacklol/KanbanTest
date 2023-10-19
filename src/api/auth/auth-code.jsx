import { request } from '@/helpers/api/request';

export const authCode = async ({
  authCode
}) => {
  const response =   await request({
    url: `profile/authCode`,
    method: 'PATCH',
    /* data: {
      authCode,
    } */
  });

  return response;
};

