import { request } from '../../helpers/api/request';

export const deleteCustomRates = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `custom-rates/${data.id}`,
    method: 'DELETE',
  });
  return response;
};
