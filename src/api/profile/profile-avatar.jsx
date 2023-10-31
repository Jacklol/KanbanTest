import { request } from '@/helpers/api/request';

export const profileAvatar = async () => {

  const response =   await request({
    url: `profile/avatar`,
    method: 'PATCH',
  });

  return response;
};

