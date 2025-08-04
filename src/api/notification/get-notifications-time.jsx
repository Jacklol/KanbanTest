import { request } from '../../helpers/api/request';

export const getNotificationsTime = async () =>
  request({
    url: `push/sending-time`,
    method: 'GET',
  });
