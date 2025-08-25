import { request } from '../../helpers/api/request';

export const addNews = async data => {
  const response = await request({
    url: `event-news`,
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    method: 'POST',
    data,
  });

  return response;
};
