import { request } from '../../helpers/api/request';

export const changeAllowGroup = async ({ data, id }) => {
  const response = await request({
    url: `section-allowance/connection/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
