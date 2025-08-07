import { request } from '../../helpers/api/request';

export const createCustomRates = async data => {
  const response = await request({
    url: `custom-rates`,
    method: 'POST',
    data,
  });

  return response;
};
