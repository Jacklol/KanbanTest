import { request } from '@/helpers/api/request';

export const signupBiometric = async (data) => {
  const response = await request({
    url: `auth/signup/biometric`,    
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
