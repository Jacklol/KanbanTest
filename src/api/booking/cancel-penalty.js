import { request } from '../../helpers/api/request';

export const cancelPenalty = async id => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `reservation/${id}/cancel-penalty`,
    method: 'POST',
  });

  return response;
};
