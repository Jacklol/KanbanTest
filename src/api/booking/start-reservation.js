import { request } from '../../helpers/api/request';

export const startReservation = async id => {
  const response = await request({
    url: `reservation/${id}/start`,
    method: 'POST',
  });

  return response;
};
