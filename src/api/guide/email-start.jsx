import { request } from '@/helpers/api/request';

export const guideEmailStart = async ({ email, id }) => {
  const response = await request({
    url: `guide-contact/${id}/email/start`,
    method: 'POST',
    data: {
      email,
    },
  });

  return response;
};
