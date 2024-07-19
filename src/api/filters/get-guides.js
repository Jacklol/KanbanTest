import { request } from '../../helpers/api/request';

export const getGuides = async data =>
  request({
    url: `filters/filter-guide`,
    method: 'POST',
    data: data.data,
  });
