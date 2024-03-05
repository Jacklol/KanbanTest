import { request } from '../../helpers/api/request';

export const restoreDeleteCard = async ({ cardId }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `club-card/restore/${cardId}`,
    method: 'DELETE',
  });

  return response;
};
