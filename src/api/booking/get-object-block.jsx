import { request } from '../../helpers/api/request';

export const getObjectBlock = async ({ id }) => {
  const response = await request({
    headers: {
      'Access-Control-Allow-Credentials': 'true',
    },
    url: `object/${id}/block`,
  });

  return response;
};
