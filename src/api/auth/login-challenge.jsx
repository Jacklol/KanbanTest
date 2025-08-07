import { request } from '../../helpers/api/request';

export const loginChallenge = async data => {
  const response = await request({
    url: `auth/login/challenge`,
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      Accept: 'application/cbor',
    },
    responseType: 'arraybuffer',
    data,
  });
  return response;
};
