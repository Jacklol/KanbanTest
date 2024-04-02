/* eslint-disable import/no-unresolved */
import { request } from '@/helpers/api/request';

export const deleteGuideAdmin = async ({ profileAdminId }) =>
  request({
    url: `guide-admin/${profileAdminId}`,
    method: 'DELETE',
  });
