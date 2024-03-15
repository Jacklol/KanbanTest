import { request } from '@/helpers/api/request';

export const getSingleAttachment = async ({ attachmentId }) => {
  const response = await request({
    url: `event-attachment/${attachmentId}`,
    method: 'GET',
  });

  return response;
};
