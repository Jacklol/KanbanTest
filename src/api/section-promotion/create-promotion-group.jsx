import { request } from '../../helpers/api/request';

export const createPromotionGroup = async data => {
  const response = await request({
    url: `section-promotion`,
    method: 'POST',
    data,
  });

  return response;
};
