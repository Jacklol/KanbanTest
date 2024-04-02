/* eslint-disable import/no-unresolved */
import { request } from '@/helpers/api/request';

export const transferGuide = async data =>
  request({
    url: `guide-transfer`,
    method: 'POST',
    data,
  });
