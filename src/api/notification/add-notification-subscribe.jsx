import { request } from '../../helpers/api/request';

export const addNotificationSubscribe = async data =>
  request({
    url: `push/subscribe`,
    method: 'POST',
    data,
  });
