import { request } from '../../helpers/api/request';

export const sendCards = async ({ profileId }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `card/email`,
    method: 'PUT',
    params: { profileId },
  });

  return response;
};
