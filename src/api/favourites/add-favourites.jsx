import { request } from '@/helpers/api/request';

export const addFavourites = async (data) => {
  const response = await request({
    url: `favourites`,
    method: 'POST',
    data
  });

  return response;
};