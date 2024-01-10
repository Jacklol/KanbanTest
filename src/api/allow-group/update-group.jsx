import { request } from '../../helpers/api/request';

export const updateGroup = async ({ data, id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `section-allowance/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
