// eslint-disable-next-line import/no-unresolved
import { request } from '@/helpers/api/request';

export const deleteGuideAttachment = async data =>
  request({
    url: `guide-attachment/${data.id}`,
    method: 'DELETE',
    data: data.data,
  });
