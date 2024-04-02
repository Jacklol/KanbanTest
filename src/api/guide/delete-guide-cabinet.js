import { request } from '../../helpers/api/request';

export const deleteGuideCabinet = async ({ id }) =>
  request({
    url: `guide-cabinet/${id}`,
    method: 'DELETE',
  });
