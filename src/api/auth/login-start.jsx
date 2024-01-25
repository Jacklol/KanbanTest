import { request } from '../../helpers/api/request';

export const loginStart = async ({ phone, code }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `auth/login/start`,
    method: 'POST',
    data: {
      phone,
      code,
    },
  });

  return response;
};
