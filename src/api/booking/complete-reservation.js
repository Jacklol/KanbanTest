import { request } from '../../helpers/api/request';

export const completeReservation = async (id, data) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `reservation/${id}/complete`,
    method: 'POST',
    data,
  });

  return response;
};
