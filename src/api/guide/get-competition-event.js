// eslint-disable-next-line import/no-unresolved
import { request } from '@/helpers/api/request';

export const getCompetitionEvent = async ({ id }) =>
  request({
    url: `competition-event?cabinetId=${id}`,
    method: 'GET',
  });
