import { request } from '../../helpers/api/request';

export const updateDiscount = async ({ discountId }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `section-discount/${discountId}`,
    method: 'PUT',
  });

  return response;
};
