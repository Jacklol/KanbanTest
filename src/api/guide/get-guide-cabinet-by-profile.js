// eslint-disable-next-line import/no-unresolved
import { request } from '@/helpers/api/request';

export const getGuideCabinetByProfile = async ({ id }) =>
  request({
    url: `guide-cabinet/profile?profileId=${id}`,
    method: 'GET',
  });
