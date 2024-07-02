import { request } from '../../helpers/api/request';

export const getObjectReservations = async ({ id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `object/${id}/reservations`,
  });

  return response;
};
