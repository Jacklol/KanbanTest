import { request } from '@/helpers/api/request';

export const loginEnd = async (data) => {
  await request({
    url: `auth/login/end`,
    method: 'POST',
    data,
  });
};
