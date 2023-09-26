import { request } from '@/helpers/api/request';

export const loginStart = async (data) => {
  await request({
    url: `auth/login/start`,
    method: 'POST',
    data,
  });
};
