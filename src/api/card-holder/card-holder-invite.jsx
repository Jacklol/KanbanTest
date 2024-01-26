import { request } from '../../helpers/api/request';

export const cardHolderInvite = async () => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `card-holder`,
    method: 'POST',
  });

  return response;
};
