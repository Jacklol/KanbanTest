import { request } from '../../helpers/api/request';

export const createCompetitionNews = async data => {
  const response = await request({
    url: `competition-news`,
    method: 'POST',
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    data,
  });

  return response;
};
