import { request } from '../../helpers/api/request';

export const blockUser = async (objectId, profileId) => {
  const response = await request({
    url: `object/${objectId}/block/${profileId}`,
    method: 'POST',
  });

  return response;
};
