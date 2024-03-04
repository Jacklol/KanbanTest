// eslint-disable-next-line import/no-unresolved
import { request } from '@/helpers/api/request';

export const getCompetitions = async () =>
  request({
    url: `competition-cabinet`,
    method: 'GET',
  });
