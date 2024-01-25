import { request } from '../../helpers/api/request';

export const sendCards = async ({ objectId }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `club-card/email`,
    method: 'PUT',
    params: { objectId },
  });
  return response;
};
