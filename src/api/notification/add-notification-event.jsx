import { request } from '../../helpers/api/request';

export const addNotificationEvent = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `notification/create-with-event-test`,
    method: 'POST',
    data,
  });

  return response;
};
