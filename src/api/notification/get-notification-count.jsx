import { request } from '../../helpers/api/request';

export const getNotificationCount = async data => {
  const response = await request({
    url: `notification/count`,
    method: 'GET',
    data,
  });

  return response;
};
