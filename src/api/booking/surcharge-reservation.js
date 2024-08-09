import { request } from '../../helpers/api/request';

export const surchargeReservation = async id => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `reservation/${id}/surcharge`,
    method: 'POST',
  });

  return response;
};
