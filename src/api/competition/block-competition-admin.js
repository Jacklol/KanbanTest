/* eslint-disable import/no-unresolved */
import { request } from '@/helpers/api/request';

export const blockCompetitionAdmin = async ({ eventAdminId, data }) =>
  request({
    url: `competition-admin/${eventAdminId}`,
    method: 'PUT',
    data,
  });
