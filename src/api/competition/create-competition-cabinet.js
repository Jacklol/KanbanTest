import { request } from '../../helpers/api/request';

export const createCompetitionCabinet = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `competition-cabinet`,
    method: 'POST',
    data,
  });

  return response;
};
