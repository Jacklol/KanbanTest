import { request } from '../../helpers/api/request';

export const signupChallenge = async data => {
  const response = await request({
    url: `auth/signup/challenge`,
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
