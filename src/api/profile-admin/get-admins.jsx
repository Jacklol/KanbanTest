import { request } from '@/helpers/api/request';

export const getAdmins = async () => {
  const response = await request({
    url: `profile-admin`,
    method: 'GET',
  });

  return response;
};
