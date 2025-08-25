import { request } from '../../helpers/api/request';

export const cardHolderFind = async data => {
  const response = await request({
    url: `card-holder/admin/find`,
    method: 'GET',
    params: data,
  });

  return response;
};
