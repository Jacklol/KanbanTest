import { request } from '../../helpers/api/request';

export const updateNotificationsTime = async data => {
  await request({
    url: `push/sending-time`,
    method: 'PUT',
    data: {
      data: { ...data, startTime: data.startTime.hour, endTime: data.endTime.hour },
    },
  });
};
