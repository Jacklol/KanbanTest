import { request } from '@/helpers/api/request';

export const updateProfile = async (data) => {
  console.log('data', data)
  const response = await request({
    url: `profile`,
    method: 'PATCH',
    data
  });

  return response;
};
