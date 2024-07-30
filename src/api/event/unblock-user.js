import { request } from '../../helpers/api/request';

export const unblockUser = async (objectId, profileId) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `object/${objectId}/block/${profileId}`,
    method: 'DELETE',
  });

  return response;
};
