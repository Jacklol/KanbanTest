import { request } from '../../helpers/api/request';

export const cardHolderMailSend = async () => {
  const response = await request({
    url: `card-holder/mail/send`,

    method: 'GET',
  });

  return response;
};
