import { request } from '@/helpers/api/request';

export const addAttachment = async data =>
  request({
    url: `event-attachment`,
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    method: 'POST',
    data,
  });
