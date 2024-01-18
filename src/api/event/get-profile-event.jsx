import { request } from '@/helpers/api/request';

export const getProfileEvent = async ({id}) => {
  const response = await request({
    url: `event?profileId=${id}`,
    method: 'GET',
  });

  return response;
};
