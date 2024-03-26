/* eslint-disable import/no-unresolved */
import { request } from '@/helpers/api/request';

export const addGuideAdmin = async data =>
  request({
    url: `guide-admin/invite`,
    method: 'POST',
    data,
  });
