import { request } from '../../helpers/api/request';

export const deleteCompetitionCabinet = async ({ id }) => {
  const response = await request({
    url: `competition-cabinet/${id}`,
    method: 'DELETE',
  });

  return response;
};
