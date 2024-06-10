import { request } from '@/helpers/api/request';
// TODO CHECK
export const deleteProfileAvatar = async ({ id }) => {

  const response = await request({
    url: `profile/avatar/${id}`,
    method: 'DELETE',
  });

  return response;
};
