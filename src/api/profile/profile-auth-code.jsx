import { request } from '@/helpers/api/request';

export const profileAuthCode = async ({ authCode }) => {
  const response = await request({
    url: `profile/authCode`,
    method: 'PATCH',
    data: {
      authCode,
    },
  });

  return response;
};
