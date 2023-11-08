import { request } from '@/helpers/api/request';

export const logout = async (
) => {
  const response =   await request({
    url: `auth/logout`,
    method: 'POST',
   
  });
  return response;
};
