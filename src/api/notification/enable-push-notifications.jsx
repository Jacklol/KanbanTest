import { request } from '../../helpers/api/request';

export const enablePushNotifications = async () => {
  const response = await request({
    url: `push/enable/`,
    method: 'POST',
  });

  return response;
};
