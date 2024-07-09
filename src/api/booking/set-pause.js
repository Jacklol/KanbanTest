import { request } from '../../helpers/api/request';

export const setPause = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `reservation/pause`,
    method: 'POST',
    data,
  });

  return response;
};
