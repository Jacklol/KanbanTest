import { request } from '../../helpers/api/request';

export const deleteCustomRates = async data => {
  const response = await request({
    url: `custom-rates/${data.id}`,
    method: 'DELETE',
  });
  return response;
};
