import { request } from '../../helpers/api/request';

export const createPromotionGroup = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `section-promotion`,
    method: 'POST',
    data,
  });

  return response;
};
