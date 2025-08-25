import { request } from '../../helpers/api/request';

export const updatePrice = async ({ data, id }) => {
  const response = await request({
    url: `price-rate/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
