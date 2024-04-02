// eslint-disable-next-line import/no-unresolved
import { request } from '@/helpers/api/request';

export const addGuideAttachment = async data =>
  request({
    url: `guide-attachment`,
    method: 'POST',
    data,
  });
