import { request } from '../../helpers/api/request';

export const surchargeReservation = async id => {
  const response = await request({
    url: `reservation/${id}/surcharge`,
    method: 'POST',
  });

  return response;
};
