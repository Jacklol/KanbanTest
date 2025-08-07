import { request } from '../../helpers/api/request';

export const enableDevicePushNotifications = async data => {
  const response = await request({
    url: `push/devices/enable`,
    method: 'POST',
    data,
  });

  return response;
};
