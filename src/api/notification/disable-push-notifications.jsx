import { request } from '../../helpers/api/request';

export const disablePushNotifications = async () => {
  const response = await request({
    url: `push/disable`,
    method: 'POST',
  });

  return response;
};
