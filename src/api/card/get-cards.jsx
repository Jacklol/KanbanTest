import { request } from '../../helpers/api/request';

export const getCards = async ({ eventId }) => {
  const response = await request({
    url: `club-card`,
    method: 'GET',
    params: { eventId },
  });

  return response;
};
