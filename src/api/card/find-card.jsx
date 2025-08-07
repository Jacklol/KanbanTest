import { request } from '../../helpers/api/request';

export const findCard = async ({ cardId }) => {
  const response = await request({
    url: `club-card/${cardId}`,
    method: 'GET',
  });

  return response;
};
