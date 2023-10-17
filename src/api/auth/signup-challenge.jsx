import { request } from '@/helpers/api/request';

export const signupChallenge = async (data) => {
  await request({
    url: `auth/signup/challenge`,
    method: 'POST',
    data,
  });
};
