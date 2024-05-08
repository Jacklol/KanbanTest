import { request } from '../../helpers/api/request';

export const updatePrice = async ({ priceId }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `price-rate/${priceId}`,
    method: 'PUT',
  });

  return response;
};
