import { request } from '../../helpers/api/request';

export const getNotificationCount = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `notification/count`,
    method: 'GET',
    data,
  });

  return response;
};
