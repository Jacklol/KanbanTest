import { request } from '@/helpers/api/request';

export const updateAttachment = async (data) => {
  const response = await request({
    url: `event-attachment/${data.id}`,
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    method: 'PUT',
    data: data.data,
  });
  return response;
};
