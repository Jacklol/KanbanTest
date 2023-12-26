import { request } from '@/helpers/api/request';

export const updateAttachment = async ({ attachmentId, title, subtitle, type }) => {
  const response = await request({
    url: `event-attachment/${attachmentId}`,
    method: 'PUT',
    data: {
      title: title,
      subtitle: subtitle,
      type: type,
    },
  });

  return response;
};
