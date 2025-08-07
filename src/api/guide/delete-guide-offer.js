import { request } from '@/helpers/api/request';

export const deleteGuideOffer = async id => {
  const response = await request({
    url: `guide-offer/${id}`,
    method: 'DELETE',
  });
  return response;
};
