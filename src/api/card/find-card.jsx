import { request } from '../../helpers/api/request';

export const findCard = async ({ cardId }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `club-card/${cardId}`,
    method: 'GET',
  });

  return response;
};
