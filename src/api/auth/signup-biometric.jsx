import { request } from '../../helpers/api/request';

export const signupBiometric = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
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
  console.log('signupBiometric', response);
  return response;
};
