// eslint-disable-next-line import/no-unresolved
import { request } from '@/helpers/api/request';

export const getAttachment = async data =>
  request({
    url: `event-attachment/${data.id}`,
    method: 'GET',
  });
