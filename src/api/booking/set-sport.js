import { request } from '../../helpers/api/request';

export const setSport = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `reservation/sport`,
    method: 'POST',
    data,
  });

  return response;
};
