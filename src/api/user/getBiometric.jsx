import { request } from '@/helpers/api/request';

export const getBiometric = async (data) => {
  await request({
    url: `/auth/login/biometric`,    
    method: 'GET',
    data,
  });
};
