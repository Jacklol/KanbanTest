import { request } from '../../helpers/api/request';

export const updatePrice = async ({ priceId }) => {
  const response = await request({
    url: `price-rate/${priceId}`,
    method: 'PUT',
  });

  return response;
};
