import { request } from '@/helpers/api/request';

export const logout = async (data) => {
  await request({
    url: `auth/logout`,
    method: 'POST',
    data,
  });
};
