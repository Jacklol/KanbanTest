// eslint-disable-next-line import/no-unresolved
import { request } from '@/helpers/api/request';

export const cancelDeleteGuideCabinet = async ({ id }) =>
  request({
    url: `guide-cabinet/cancel-delete/${id}`,
    method: 'GET',
  });
