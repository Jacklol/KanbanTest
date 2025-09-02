import { request } from '../../helpers/api/request';

export const purchaseOfAClubCard = async cardId => {
  const response = await request({
    url: `card-holder/request/${cardId}`,

    method: 'POST',
  });
  return response;
};
