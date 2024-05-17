import { request } from '../../helpers/api/request';

export const createDiscountGroup = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `section-discount`,
    method: 'POST',
    data,
  });

  return response;
};
