import { request } from '../../helpers/api/request';

export const updateGuideOffer = async ({ data, id }) =>
  request({
    url: `guide-offer/${id}`,
    method: 'PUT',
    data,
  });
