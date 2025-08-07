 
import { request } from '@/helpers/api/request';

export const blockGuideAdmin = async ({ eventAdminId, data }) =>
  request({
    url: `guide-admin/${eventAdminId}`,
    method: 'PUT',
    data,
  });
