import { request } from '../../helpers/api/request';

export const updatePromotion = async ({ data, id }) => {
  const response = await request({
    url: `promotion-rate/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
