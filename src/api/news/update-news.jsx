import { request } from '../../helpers/api/request';

export const updateNews = async ({ id, data }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `event-news/${id}`,
    headers: {
      'Content-Type': 'multipart/form-data;',
    },
    method: 'PUT',
    data,
  });

  return response;
};
