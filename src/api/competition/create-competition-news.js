import { request } from '../../helpers/api/request';

export const createCompetitionNews = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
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
