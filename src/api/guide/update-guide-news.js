import { request } from '../../helpers/api/request';

export const updateGuideNews = async ({ id, data }) =>
  request({
    url: `guide-news/${id}`,
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    method: 'PUT',
    data,
  });
