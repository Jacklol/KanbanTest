import { request } from '../../helpers/api/request';

export const confirmCheckIn = async id => {
  const response = await request({
    url: `reservation/${id}/start`,
    method: 'POST',
  });

  return response;
};
