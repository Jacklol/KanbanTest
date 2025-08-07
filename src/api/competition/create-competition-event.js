import { request } from '../../helpers/api/request';

export const createCompetitionEvent = async data => {
  const response = await request({
    url: `competition-event`,
    method: 'POST',
    data,
  });

  return response;
};
