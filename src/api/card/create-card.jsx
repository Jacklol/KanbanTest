import { request } from '../../helpers/api/request';

export const createCard = async data => {
  const response = await request({
    url: `club-card`,
    method: 'POST',
    data,
  });

  return response;
};
