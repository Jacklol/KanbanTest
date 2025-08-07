import { request } from '../../helpers/api/request';

export const updateCompetitionCabinet = async ({ data, id }) => {
  const response = await request({
    url: `competition-cabinet/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
