import { request } from '../../helpers/api/request';

export const updateCompetitionCabinet = async ({ data, id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `competition-cabinet/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
