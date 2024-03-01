import { request } from '@/helpers/api/request';

export const getProfile = async () =>
  await request({
    url: `profile`,
    method: 'GET',
  });
