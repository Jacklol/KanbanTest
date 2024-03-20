import { request } from '../../helpers/api/request';

export const blockGuideCabinet = async ({ data, id }) =>
  request({
    url: `guide-cabinet/block/${id}`,
    method: 'PUT',
    data,
  });
