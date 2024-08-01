import { request } from '../../helpers/api/request';

export const getAllEvents = async () => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `event`,
    method: 'GET',
  });

  return response;
};
