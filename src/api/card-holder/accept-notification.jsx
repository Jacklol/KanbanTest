import { request } from '../../helpers/api/request';

export const acceptNotification = async ({ profileId, data }) => {
  console.log(data);
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `card-holder/accept-notification/${profileId}`,

    method: 'POST',
    data,
  });
  return response;
};
