import { request } from '../../helpers/api/request';

export const restoreDeleteCardHolder = async ({ cardId }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `card-holder/${cardId}`,
    method: 'DELETE',
  });

  return response;
};
