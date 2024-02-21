import { request } from '../../helpers/api/request';

export const changeAllowGroup = async ({ data, id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `section-allowance/connection/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
