import { request } from '../../helpers/api/request';

export const createCustomRates = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `custom-rates`,
    method: 'POST',
    data,
  });

  return response;
};
