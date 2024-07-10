import { request } from '../../helpers/api/request';

export const getObjects = async data =>
  request({
    url: `filters/filter-object`,
    method: 'POST',
    data: data.data,
  });
