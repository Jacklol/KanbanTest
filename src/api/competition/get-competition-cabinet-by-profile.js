// eslint-disable-next-line import/no-unresolved
import { request } from '@/helpers/api/request';

export const getCompetitionCabinetByProfile = async ({ id }) =>
  request({
    url: `competition-cabinet/profile?profileId=${id}`,
    method: 'GET',
  });
