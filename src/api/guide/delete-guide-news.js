import { request } from '../../helpers/api/request';

export const deleteGuideNews = async ({ id }) =>
  request({
    url: `guide-news/${id}`,
    method: 'DELETE',
  });
