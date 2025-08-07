 
import { request } from '@/helpers/api/request';

export const getGuideReview = async ({ id }) =>
  request({
    url: `guide-review?guideId=${id}`,
    method: 'GET',
  });
