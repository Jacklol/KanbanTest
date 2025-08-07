import { request } from '../../helpers/api/request';

export const setPause = async data => {
  const response = await request({
    url: `reservation/pause`,
    method: 'POST',
    data,
  });

  return response;
};
