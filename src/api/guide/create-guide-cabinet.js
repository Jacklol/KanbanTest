import { request } from '../../helpers/api/request';

export const createGuideCabinet = async data =>
  request({
    url: `guide-cabinet`,
    method: 'POST',
    data,
  });
