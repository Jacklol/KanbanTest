import { request } from '@/helpers/api/request';

export const addCompetitionRegistration = async data => {
  const response = await request({
    url: `competition-registration`,
    /* headers: {
      'Content-Type': 'multipart/form-data;',
    }, */
    method: 'POST',
    data,
  });

  return response;
};
