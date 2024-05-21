import { request } from '@/helpers/api/request';

export const eventEmailStart = async ({ email, id }) => {
  const response = await request({
    url: `event-contact/${id}/email/start`,
    method: 'POST',
    data: {
      email,
    },
  });

  return response;
};
