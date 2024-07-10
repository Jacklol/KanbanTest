/* eslint-disable import/no-unresolved */
import { request } from '@/helpers/api/request';

export const locationEvent = async data =>
  request({
    url: `event`,
    method: 'POST',
    data,
  });
