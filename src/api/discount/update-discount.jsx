import { request } from '../../helpers/api/request';

export const updateDiscount = async ({ discountId }) => {
  const response = await request({
    url: `discount-rate/${discountId}`,
    method: 'PUT',
  });

  return response;
};
