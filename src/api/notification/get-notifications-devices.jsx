import { request } from '../../helpers/api/request';

export const getNotificationsDevices = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `push/devices`,
    method: 'GET',
    data,
  });
  return response;
};
