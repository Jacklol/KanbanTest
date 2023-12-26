import { request } from '@/helpers/api/request';

export const getAttachment = async (data) => {
  const response = await request({
    url: `event-attachment/${data.id}`,
    method: 'GET',
  });
  return response;
};
