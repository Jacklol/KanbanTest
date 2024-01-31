import { request } from '@/helpers/api/request';

export const deleteAttachment = async data => {
  const response = await request({
    url: `event-attachment/${data.id}`,
    method: 'DELETE',
    data: data.data,
  });
  return response;
};
