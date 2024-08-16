import { request } from '../../helpers/api/request';

export const getFeedbackAverageTotal = async id => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    headers: {
      'Access-Control-Allow-Credentials': 'true',
    },
    url: `event-to-profile-review/average-total?profileId=${id}`,
  });

  return response;
};
