import { request } from '@/helpers/api/request';

export const addAdmin = async (data) => {
  const response = await request({
    url: `profile-admin`,
    method: 'POST',
    data
  });

  return response;
};