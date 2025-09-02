import { request } from '../../helpers/api/request';

export const cardHolderAccept = async ({ profileId, data }) => {
  const response = await request({
    url: `card-holder/accept/${profileId}`,
    headers: {
      'Content-Type': 'application/json',
    },
    method: 'PUT',
    data,
  });

  return response;
};
