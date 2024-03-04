import { request } from '../../helpers/api/request';

export const createCompetitionEvent = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `competition-event`,
    method: 'POST',
    data,
  });

  return response;
};
