import { request } from '@/helpers/api/request';

export const searchCompetition = async data =>
  request({
    url: `search/competition`,
    method: 'GET',
    params: { term: data },
  });
