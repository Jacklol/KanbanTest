import { request } from '../../helpers/api/request';

export const cancelReservation = async id => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `reservation/${id}/cancel`,
    method: 'POST',
  });

  return response;
};
