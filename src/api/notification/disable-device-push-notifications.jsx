import { request } from '../../helpers/api/request';

export const disableDevicePushNotifications = async data => {
  const response = await request({
    url: `push/devices/disable`,
    method: 'POST',
    data,
  });

  return response;
};
