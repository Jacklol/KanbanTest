import { request } from '@/helpers/api/request';

export const loginCode = async (data) => {
  await request({
    url: `auth/login/code`,
    method: 'POST',
    data,
  });
};
