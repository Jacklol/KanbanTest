import { request } from '@/helpers/api/request';

export const blockAdmin = async data =>
  request({
    url: `profile-admin/${data.profileAdminId}`,
    method: 'PUT',
    data,
  });
