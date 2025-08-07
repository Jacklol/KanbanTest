import { request } from '../../helpers/api/request';

export const updateCompetitionEvent = async ({ data, id }) => {
  const response = await request({
    url: `competition-event/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
