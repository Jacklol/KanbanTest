import { request } from '@/helpers/api/request';

export const eventEmailEnd = async ({
  email,
  code,
  id,
}) => {

  const response =   await request({
    url: `event-contact/${id}/email/end`,
    method: 'POST',
    data: {
      email,
      code
    }
  });

  return response;
};

