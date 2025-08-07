import { request } from '../../helpers/api/request';

export const deleteEvent = async ({ id }) => {
  const response = await request({
    url: `event/${id}`,
    method: 'DELETE',
  });

  return response;
};
