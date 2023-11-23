import { request } from '@/helpers/api/request';

export const loginChallenge = async (data) => {
  await request({
    url: `auth/login/challenge`,
    method: 'POST',
    headers: {
      'content-type': 'application/cbor',
      Accept: 'application/cbor',
    },
    data,
  });
};
