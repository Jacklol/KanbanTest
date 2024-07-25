import { request } from '../../helpers/api/request';

export const rejectReservation = async id => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `reservation/${id}/reject`,
    method: 'POST',
  });

  return response;
};
