import { request } from '../../helpers/api/request';

export const enableDevicePushNotifications = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `push/devices/enable`,
    method: 'POST',
    data,
  });

  return response;
};
