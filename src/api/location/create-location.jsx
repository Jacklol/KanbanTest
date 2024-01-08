import { request } from '../../helpers/api/request';

export const createLocation = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `location`,
    method: 'POST',
    data,
  });

  return response;
};
