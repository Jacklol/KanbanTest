import { request } from '../../helpers/api/request';

export const cancelPenalty = async id => {
  const response = await request({
    url: `reservation/${id}/cancel-penalty`,
    method: 'POST',
  });

  return response;
};
