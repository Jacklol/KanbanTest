import { request } from '@/helpers/api/request';

export const getUser= async (data) => {
  await request({
    url: `auth/login/biometric`,
    method: 'POST',
    data,
  });
};
