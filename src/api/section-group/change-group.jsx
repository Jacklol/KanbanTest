import { request } from '../../helpers/api/request';

export const changeSectionGroup = async ({ data, id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `section-group/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
