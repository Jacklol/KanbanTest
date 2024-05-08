import { request } from '@/helpers/api/request';

export const competitionEmailEnd = async ({
  email,
  code,
  id,
}) => {

  const response =   await request({
    url: `competition-contact/${id}/email/end`,
    method: 'POST',
    data: {
      email,
      code
    }
  });

  return response;
};

