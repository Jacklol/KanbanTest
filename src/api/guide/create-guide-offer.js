import { request } from '../../helpers/api/request';

export const createGuideOffer = async data =>
  request({
    url: `guide-offer`,
    method: 'POST',
    data,
  });
