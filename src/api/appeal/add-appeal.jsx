// eslint-disable-next-line import/no-unresolved
import { request } from '@/helpers/api/request';

export const addAppeal = async data =>
  request({
    url: `appeal`,
    method: 'POST',
    data,
  });
