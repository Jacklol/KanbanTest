// eslint-disable-next-line import/no-unresolved
import { request } from '@/helpers/api/request';

export const deleteGuideReview = async data =>
  request({
    url: `guide-review/clear/previous?guideId=${data.guideId}`,
    method: 'DELETE',
    data,
  });
