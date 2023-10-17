import { request } from '@/helpers/api/request';

export const signUp = async (data) => {
  await request({
    url: `auth/signup`,
    method: 'POST',
    data,
  });
};
