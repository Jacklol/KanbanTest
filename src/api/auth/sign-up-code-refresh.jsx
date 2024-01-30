import { request } from '../../helpers/api/request';

export const signUpCodeRefresh = async ({ phone }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `auth/signup/code-refresh`,
    method: 'POST',
    data: {
      phone,
    },
  });

  return response;
};
