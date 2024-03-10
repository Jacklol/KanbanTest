import { request } from '../../helpers/api/request';

export const blockCompetitionCabinet = async ({ data, id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `competition-cabinet/block/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
