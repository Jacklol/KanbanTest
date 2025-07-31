import { request } from '../../helpers/api/request';

export const disablePushNotifications = async () => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `push/disable`,
    method: 'POST',
  });

  return response;
};
