import { request } from '@/helpers/api/request';

export const getBiometric = async (data) => {
  await request({
    url: `/api/auth/login/biometric`,
    method: 'GET',
    data,
  });
};
