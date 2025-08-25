import { request } from '@/helpers/api/request';

export const deleteReservation = async id => {
  const response = await request({
    url: `reservation/${id}`,
    method: 'DELETE',
  });
  return response;
};
