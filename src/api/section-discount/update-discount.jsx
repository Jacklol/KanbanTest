import { request } from '../../helpers/api/request';

export const updateDiscount = async ({ data, id }) => {
  const response = await request({
    url: `discount-rate/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
