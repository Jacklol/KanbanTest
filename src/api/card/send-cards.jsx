import { request } from '../../helpers/api/request';

export const sendCards = async ({ objectId }) => {
  const response = await request({
    url: `club-card/mail`,
    method: 'GET',
    params: { objectId },
  });
  return response;
};
