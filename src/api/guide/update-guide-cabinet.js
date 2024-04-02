import { request } from '../../helpers/api/request';

export const updateGuideCabinet = async ({ data, id }) =>
  request({
    url: `guide-cabinet/${id}`,
    method: 'PUT',
    data,
  });
