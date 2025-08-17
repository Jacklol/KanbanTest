import { request } from '../../helpers/api/request';

export const enablePushNotifications = async () => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `push/enable/`,
    method: 'POST',
  });

  return response;
};
