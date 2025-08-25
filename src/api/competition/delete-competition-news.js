import { request } from '../../helpers/api/request';

export const deleteCompetitionNews = async ({ id }) => {
  const response = await request({
    url: `competition-news/${id}`,
    method: 'DELETE',
  });

  return response;
};
