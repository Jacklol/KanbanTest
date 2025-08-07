 
import { request } from '@/helpers/api/request';

export const getGuides = async () =>
  request({
    url: `guide-cabinet`,
    method: 'GET',
  });
