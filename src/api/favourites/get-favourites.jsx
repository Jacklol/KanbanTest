import { request } from '@/helpers/api/request';

export const getFavourites = async () => {
  const response = await request({
    url: `favourites`,
    method: 'GET',
  });

  return response;
};