import { request } from '@/helpers/api/request';

export const loginBiometric = async (data) => {
  await request({
    url: `/auth/login/biometric`,    
    method: 'GET',
    data,
  });
};
