import { request } from '@/helpers/api/request';

export const profileAuthCode = async ({ authCode }) => {
  const response = await request({
    url: `profile/authCode`,
    method: 'PUT',
    data: {
      authCode,
    },
  });

  return response;
};
