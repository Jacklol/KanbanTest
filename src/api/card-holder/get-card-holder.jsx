import { request } from '../../helpers/api/request';

export const getCardHolder = async ({ holderId }) => {
  const response = await request({
    url: `card-holder/${holderId}`,
    method: 'GET',
  });

  return response;
};
