import { request } from '../../helpers/api/request';

export const deleteEvent = async ({ id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `event/${id}`,
    method: 'DELETE',
  });

  return response;
};
