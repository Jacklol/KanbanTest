import { request } from '@/helpers/api/request';

export const eventEmailStart = async ({ email, id }) =>
  request({
    url: `event-contact/${id}/email/start`,
    method: 'POST',
    data: {
      email,
    },
  });
