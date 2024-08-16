import { request } from '../../helpers/api/request';

export const getFeedbackAverage = async (id, eventId) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    headers: {
      'Access-Control-Allow-Credentials': 'true',
    },
    url:
      eventId === undefined
        ? `event-to-profile-review/average?profileId=${id}`
        : `event-to-profile-review/average?profileId=${id}&eventId=${eventId}`,
  });

  return response;
};
