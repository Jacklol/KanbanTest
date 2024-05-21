import { request } from '@/helpers/api/request';

export const guideEmailEnd = async ({
  email,
  code,
  id,
}) => {

  const response =   await request({
    url: `guide-contact/${id}/email/end`,
    method: 'POST',
    data: {
      email,
      code
    }
  });

  return response;
};

