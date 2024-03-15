import { request } from '../../helpers/api/request';

export const deleteCompetitionCabinet = async ({ id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `competition-cabinet/${id}`,
    method: 'DELETE',
  });

  return response;
};
