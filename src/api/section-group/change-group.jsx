import { request } from '../../helpers/api/request';

export const changeSectionGroup = async ({ data, id }) => {
  const response = await request({
    url: `section-price/connection/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
