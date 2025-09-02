import { request } from '../../helpers/api/request';

export const getCardHolderCards = async () => {
  const response = await request({
    url: `card-holder`,
    method: 'GET',
  });

  return response;
};
