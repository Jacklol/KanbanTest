import { request } from '@/helpers/api/request';

export const deleteAdmin = async ({ profileAdminId }) => {
  const response = await request({
    url: `profile-admin/${profileAdminId}`,
    method: 'DELETE',
  });

  return response;
};
