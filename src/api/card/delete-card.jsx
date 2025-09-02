import { request } from '../../helpers/api/request';

export const deleteCard = async ({ cardId }) => {
  const response = await request({
    url: `club-card/${cardId}`,
    method: 'DELETE',
  });

  return response;
};
