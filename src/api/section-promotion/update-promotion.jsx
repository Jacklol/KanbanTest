import { request } from '../../helpers/api/request';

export const updatePromotion = async ({ data, id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `section-promotion/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
