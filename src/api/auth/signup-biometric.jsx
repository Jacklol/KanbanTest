import { request } from '@/helpers/api/request';

export const signupBiometric = async (data) => {
  await request({
    url: `auth/signup/biometric`,
    method: 'POST',
    data,
  });
};
