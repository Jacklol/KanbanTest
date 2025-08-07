import { request } from '@/helpers/api/request';

export const deleteCompetitionEvent = async id => {
  const response = await request({
    url: `competition-event/${id}`,
    method: 'DELETE',
  });
  return response;
};
