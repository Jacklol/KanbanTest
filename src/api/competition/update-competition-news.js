import { request } from '../../helpers/api/request';

export const updateCompetitionNews = async ({ id, data }) => {
  const response = await request({
    url: `competition-news/${id}`,
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    method: 'PUT',
    data,
  });

  return response;
};
