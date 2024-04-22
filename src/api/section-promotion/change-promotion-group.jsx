import { request } from '../../helpers/api/request';

export const changePromotionGroup = async ({ data, id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `section-promotion/connection/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
