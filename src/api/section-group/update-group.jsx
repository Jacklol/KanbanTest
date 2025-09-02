import { request } from '../../helpers/api/request';

export const updateGroup = async ({ data, id }) => {
  const response = await request({
    url: `section-allowance/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
