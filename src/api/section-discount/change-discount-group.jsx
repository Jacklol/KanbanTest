import { request } from '../../helpers/api/request';

export const changeDiscountGroup = async ({ data, id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `section-discount/connection/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
