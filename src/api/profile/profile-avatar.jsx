import { request } from '@/helpers/api/request';

export const profileAvatar = async (data) => {
  const response = await request({
    url: 'profile/avatar',
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    method: 'PATCH',
    data,
  });

  return response;
};
