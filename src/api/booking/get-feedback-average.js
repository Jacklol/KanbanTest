import { request } from '../../helpers/api/request';

export const getFeedbackAverage = async (id, eventId) => {
  const pathEventReview = `event-to-profile-review/average?profileId=${id}`;
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    headers: {
      'Access-Control-Allow-Credentials': 'true',
    },
    url: eventId === undefined ? pathEventReview : `${pathEventReview}&eventId=${eventId}`,
  });

  return response;
};
