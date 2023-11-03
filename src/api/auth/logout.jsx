import { request } from '@/helpers/api/request';

export const logout = async () => {
  await request({
    url: `auth/logout`,
    method: 'POST',

  });
};
