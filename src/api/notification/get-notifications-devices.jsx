import { request } from '../../helpers/api/request';

export const getNotificationsDevices = async data => {
  const response = await request({
    url: `push/devices`,
    method: 'GET',
    data,
  });
  return response;
};
