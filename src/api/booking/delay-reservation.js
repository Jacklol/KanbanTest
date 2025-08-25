import { request } from '../../helpers/api/request';

export const delayReservation = async (id, data) => {
  const response = await request({
    url: `reservation/${id}/delay`,
    method: 'POST',
    data,
  });

  return response;
};
