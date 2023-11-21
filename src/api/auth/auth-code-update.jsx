import { request } from '@/helpers/api/request';

export const authCodeUpdate = async (data) => {
  await request({
    url: `auth/code/update`,
    method: 'PUT',
    data,
  });
  
};
