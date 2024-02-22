import { request } from '@/helpers/api/request';

export const profilePassport = async data =>
  await request({
    url: `profile/passport`,
    method: 'PUT',
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    data,
  });
