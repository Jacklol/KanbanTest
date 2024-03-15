import { request } from '@/helpers/api/request';

export const transferEvent = async (data) => {
  const response = await request({
    url: `event-transfer`,
    method: 'POST',
    data,
  });

  return response;
};
