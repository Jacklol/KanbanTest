import { request } from '../../helpers/api/request';

export const blockCompetitionCabinet = async ({ data, id }) => {
  const response = await request({
    url: `competition-cabinet/block/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
