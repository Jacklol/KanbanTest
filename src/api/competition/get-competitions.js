 
import { request } from '@/helpers/api/request';

export const getCompetitions = async () =>
  request({
    url: `competition-cabinet`,
    method: 'GET',
  });
