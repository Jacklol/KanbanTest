import { request } from '../../helpers/api/request';

export const getObjectPenalty = async ({ id }) => {
  const response = await request({
    headers: {
      'Access-Control-Allow-Credentials': 'true',
    },
    url: `object/${id}/penalty`,
  });

  return response;
};
