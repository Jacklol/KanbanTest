import { request } from '@/helpers/api/request';

export const getEventAdmins = async () => {
  const response = await request({
    url: `event-admin`,
    method: 'GET',
  });

  return response;
};
