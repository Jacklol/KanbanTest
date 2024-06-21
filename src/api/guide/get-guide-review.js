// eslint-disable-next-line import/no-unresolved
import { request } from '@/helpers/api/request';

export const getGuideReview = async ({ id }) =>
  request({
    url: `guide-review?guideId=${id}`,
    method: 'GET',
  });
