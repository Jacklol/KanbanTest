import { request } from '../../helpers/api/request';

export const updateDiscount = async ({ data, id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `section-discount/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
