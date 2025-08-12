import { request } from '../../helpers/api/request';

export const cancelReservation = async id => {
  const response = await request({
    url: `reservation/${id}/cancel`,
    method: 'POST',
  });

  return response;
};
