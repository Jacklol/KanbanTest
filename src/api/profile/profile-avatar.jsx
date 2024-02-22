import { request } from '@/helpers/api/request';

export const profileAvatar = async ({data, id}) => {
  const response = await request({
    url: `profile/avatar/${id}`,
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    method: 'PUT',
    data,
  });

  return response;
};
