import { request } from '../../helpers/api/request';

export const signUp = async ({ phone, name }) => {
  const response = await request({
    url: `auth/signup`,
    method: 'POST',
    data: {
      phone,
      name,
    },
  });

  return response;
};
