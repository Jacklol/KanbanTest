import { request } from '../../helpers/api/request';

export const startReservation = async id => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `reservation/${id}/start`,
    method: 'POST',
  });

  return response;
};
