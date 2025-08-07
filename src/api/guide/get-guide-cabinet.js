 
import { request } from '@/helpers/api/request';

export const getGuideCabinet = async ({ id }) =>
  request({
    url: `guide-cabinet/cabinet/${id}`,
    method: 'GET',
  });
