// eslint-disable-next-line import/no-unresolved
import { request } from '@/helpers/api/request';

export const deleteGuideOffer = async id => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `guide-offer/${id}`,
    method: 'DELETE',
  });
  return response;
};
