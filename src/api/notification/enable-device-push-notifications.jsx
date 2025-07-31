import { request } from '../../helpers/api/request';

export const enableDevicePushNotifications = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `push/device/enable`,
    method: 'POST',
    data,
  });

  return response;
};
