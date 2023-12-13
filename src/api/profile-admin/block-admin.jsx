import { request } from '@/helpers/api/request';

export const blockAdmin = async (data) => {
  const response = await request({
    url: `profile-admin/${data.profileAdminId}`,
    method: 'PUT',
    data
  });

  return response;
};