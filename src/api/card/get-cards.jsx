import { request } from '../../helpers/api/request';

export const getCards = async ({ objectId }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `card`,
    method: 'GET',
    params: { objectId },
  });

  return response;
};
