import { request } from '@/helpers/api/request';

export const loginChallenge = async (data) => {
  await request({
    url: `auth/login/challenge`,
    method: 'POST',
    data,
  });
};
