import { request } from '../../helpers/api/request';

export const completeReservation = async (id, data) => {
  const response = await request({
    url: `reservation/${id}/complete`,
    method: 'POST',
    data,
  });

  return response;
};
