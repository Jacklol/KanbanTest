import { request } from '@helpers/api/request';

export const searchByObject = ({ id, params, signal }) =>
  request({
    url: `search/object/${id}`,
    method: 'GET',
    params,
    signal,
  });
