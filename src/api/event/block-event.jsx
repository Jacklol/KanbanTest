import { request } from '../../helpers/api/request';

export const blockEvent = async data =>
  request({
    url: `event/block`,
    method: 'POST',
    data,
  });
