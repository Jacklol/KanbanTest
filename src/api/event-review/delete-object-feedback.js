// eslint-disable-next-line import/no-unresolved
import { request } from '@/helpers/api/request';

export const deleteObjectReview = async data =>
  request({
    url: `eventReview`,
    method: 'DELETE',
    data,
  });
