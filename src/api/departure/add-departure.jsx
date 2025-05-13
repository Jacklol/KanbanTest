import { request } from '@/helpers/api/request';

export const addDeparture = async ({ data, id }) =>
  request({
    url: `departure/${id}`,
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    method: 'POST',
    data,
  });
