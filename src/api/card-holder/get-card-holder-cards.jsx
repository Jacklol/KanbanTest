import { request } from '../../helpers/api/request';

export const getCardHolderCards = async () => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `card-holder`,
    method: 'GET',
  });

  return response;
};
