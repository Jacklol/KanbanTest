import { request } from '../../helpers/api/request';

export const createDiscountGroup = async data => {
  const response = await request({
    url: `section-discount`,
    method: 'POST',
    data,
  });

  return response;
};
