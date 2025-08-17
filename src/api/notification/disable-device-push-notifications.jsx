import { request } from '../../helpers/api/request';

export const disableDevicePushNotifications = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `push/devices/disable`,
    method: 'POST',
    data,
  });

  return response;
};
