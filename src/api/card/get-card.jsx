import { request } from '../../helpers/api/request';

export const getCard = async ({ cardId }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `card/${cardId}`,
    method: 'GET',
  });

  return response;
};
