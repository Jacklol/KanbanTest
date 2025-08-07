import { request } from '../../helpers/api/request';

export const getNotification = async data => {
  const response = await request({
    url: `notification`,
    method: 'GET',
    data,
  });
  return response;
};
