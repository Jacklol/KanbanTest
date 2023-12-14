import { request } from '@/helpers/api/request';

export const getContacts = async (data) => {
  const response = await request({
    url: `event-contact/${data.id}`,
    method: 'GET',
  });
  return response;
};
