import { request } from '@/helpers/api/request';

export const profileSocials = async () => {

  const response =   await request({
    url: `profile/socials`,
    method: 'PATCH',
  });

  return response;
};

