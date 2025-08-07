import { request } from '../../helpers/api/request';

export const updateCard = async ({ data, cardId }) => {
  const response = await request({
    url: `club-card/${cardId}`,
    method: 'PUT',
    data,
  });

  return response;
};
