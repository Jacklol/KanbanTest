import { request } from '@/helpers/api/request';

export const competitionEmailStart = async ({ email, id }) => {
  const response = await request({
    url: `competition-contact/${id}/email/start`,
    method: 'POST',
    data: {
      email,
    },
  });

  return response;
};
