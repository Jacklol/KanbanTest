import { request } from '@/helpers/api/request';

export const sectionUpdate = async (sectionId, data) =>
  await request({
    url: `section/${sectionId}`,
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    method: 'PUT',
    data,
  });
