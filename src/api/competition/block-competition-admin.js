/* eslint-disable import/no-unresolved */
/* eslint-disable sonarjs/prefer-immediate-return */
import { request } from '@/helpers/api/request';

export const blockCompetitionAdmin = async ({ eventAdminId, data }) => {
  const response = await request({
    url: `competition-admin/${eventAdminId}`,
    method: 'PUT',
    data,
  });

  return response;
};
