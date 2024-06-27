import { request } from '../../helpers/api/request';

export const getCompetitions = async data =>
  request({
    url: `filters/filter-competition`,
    method: 'POST',
    data: data.data,
  });
