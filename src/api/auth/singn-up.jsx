import { request } from '@/helpers/api/request';

export const singnUp = async (data) => {
  await request({
    url: `auth/signup`,
    method: 'POST',
    data,
  });
};
