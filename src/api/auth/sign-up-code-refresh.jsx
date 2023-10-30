import { request } from '@/helpers/api/request';

export const signUpCodeRefresh = async ({ phone }) => {
  const response = await request({
    url: `auth/signup/signup/code-refresh`,
    method: 'POST',
    data: {
      phone,
    },
  });

  return response;
};
