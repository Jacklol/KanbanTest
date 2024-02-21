import { request } from '@/helpers/api/request';

export const profilePassport = async ({data, id}) => {

  const response = await request({
    url: `profile/passport/${id}`,
    method: 'PUT',
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    data
  });

  return response;
};
