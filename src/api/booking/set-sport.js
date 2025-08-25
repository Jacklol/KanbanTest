import { request } from '../../helpers/api/request';

export const setSport = async data => {
  const response = await request({
    url: `reservation/sport`,
    method: 'POST',
    data,
  });

  return response;
};
