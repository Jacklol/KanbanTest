import { request } from '../../helpers/api/request';

export const deleteCompetitionNews = async ({ id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `competition-news/${id}`,
    method: 'DELETE',
  });

  return response;
};
