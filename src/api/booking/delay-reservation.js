import { request } from '../../helpers/api/request';

export const delayReservation = async (id, data) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `reservation/${id}/delay`,
    method: 'POST',
    data,
  });

  return response;
};
