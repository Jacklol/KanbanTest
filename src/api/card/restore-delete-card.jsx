import { request } from '../../helpers/api/request';

export const restoreDeleteCard = async ({ cardId }) => {
  const response = await request({
    url: `club-card/restore/${cardId}`,
    method: 'DELETE',
  });

  return response;
};
