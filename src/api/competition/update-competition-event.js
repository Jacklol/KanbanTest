import { request } from '../../helpers/api/request';

export const updateCompetitionEvent = async ({ data, id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `competition-event/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
