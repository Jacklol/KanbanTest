import { request } from '../../helpers/api/request';

export const getNotificationsTime = async () => {
  await request({
    url: `push/sending-time`,
    method: 'GET',
  });
};
