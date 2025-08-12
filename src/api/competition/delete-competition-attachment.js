import { request } from '@/helpers/api/request';

export const deleteCompetitionAttachment = async data => {
  const response = await request({
    url: `competition-attachment/${data.id}`,
    method: 'DELETE',
    data: data.data,
  });
  return response;
};
