import { request } from '../../helpers/api/request';

export const restoreDeleteCardHolder = async ({ cardId }) => {
  const response = await request({
    url: `card-holder/${cardId}`,
    method: 'DELETE',
  });

  return response;
};
