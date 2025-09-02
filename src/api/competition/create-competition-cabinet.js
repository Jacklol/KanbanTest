import { request } from '../../helpers/api/request';

export const createCompetitionCabinet = async data => {
  const response = await request({
    url: `competition-cabinet`,
    method: 'POST',
    data,
  });

  return response;
};
