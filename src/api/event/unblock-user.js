import { request } from '../../helpers/api/request';

export const unblockUser = async (objectId, profileId) => {
  const response = await request({
    url: `object/${objectId}/unblock/${profileId}`,
    method: 'DELETE',
  });

  return response;
};
