// eslint-disable-next-line import/no-unresolved
import { request } from '@/helpers/api/request';

export const getCompetitionCabinet = async ({ id }) =>
  request({
    url: `competition-cabinet/cabinet/${id}`,
    method: 'GET',
  });
