import { request } from '../../helpers/api/request';

export const createSectionGroup = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `section-group`,
    method: 'POST',
    data,
  });

  return response;
};
