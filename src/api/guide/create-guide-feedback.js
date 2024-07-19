/* eslint-disable import/no-unresolved */
import { request } from '@/helpers/api/request';

export const createGuideFeedback = async data =>
  request({
    url: `guide-review`,
    method: 'POST',
    data,
  });
