import { request } from '../../helpers/api/request';

export const rejectReservation = async id => {
  const response = await request({
    url: `reservation/${id}/reject`,
    method: 'POST',
  });

  return response;
};
