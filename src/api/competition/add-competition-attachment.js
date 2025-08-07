import { request } from '@/helpers/api/request';

export const addCompetitionAttachment = async data => {
  const response = await request({
    url: `competition-attachment`,
    /* headers: {
      'Content-Type': 'multipart/form-data;',
    }, */
    method: 'POST',
    data,
  });

  return response;
};
