import { request } from '../../helpers/api/request';

export const deleteNews = async ({ id }) => {
  const response = await request({
    url: `event-news/${id}`,
    method: 'DELETE',
  });

  return response;
};
