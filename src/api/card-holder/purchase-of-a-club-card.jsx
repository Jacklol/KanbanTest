import { request } from '../../helpers/api/request';

export const purchaseOfAClubCard = async cardId => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `card-holder/request/${cardId}`,

    method: 'POST',
  });
  return response;
};
