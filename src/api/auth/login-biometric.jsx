import { request } from '@/helpers/api/request';

export const loginBiometric = async (data) => {
  const response = await request({
    url: `auth/login/biometric`,    
    method: 'POST',
    headers: {
      'content-type': 'application/cbor',
      Accept: 'application/cbor',
    },
    responseType: 'arraybuffer',
    data,
  });
  return response;
};
