// eslint-disable-next-line import/no-unresolved
import { request } from '@/helpers/api/request';

export const getGuideOffer = async ({ id }) =>
  request({
    url: `guide-offer?guideId=${id}`,
    method: 'GET',
  });
