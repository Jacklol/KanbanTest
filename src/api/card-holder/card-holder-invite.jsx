import { request } from '../../helpers/api/request';

export const cardHolderInvite = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `card-holder`,
    method: 'POST',
    data,
  });
  return response;
};
