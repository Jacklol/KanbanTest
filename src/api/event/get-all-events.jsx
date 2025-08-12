import { request } from '../../helpers/api/request';

export const getAllEvents = async () => {
  const response = await request({
    url: `event`,
    method: 'GET',
  });

  return response;
};
