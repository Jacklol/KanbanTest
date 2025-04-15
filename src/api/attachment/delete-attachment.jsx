import { request } from '@/helpers/api/request';

export const deleteAttachment = async data =>
  request({
    url: `event-attachment/${data.id}`,
    method: 'DELETE',
    data: data.data,
  });
