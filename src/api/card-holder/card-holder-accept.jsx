import { request } from '../../helpers/api/request';

export const cardHolderAccept = async ({ holderId }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `card-holder/accept/${holderId}`,
    method: 'PUT',
  });

  return response;
};
