/* eslint-disable import/no-unresolved */
/* eslint-disable sonarjs/prefer-immediate-return */
import { request } from '@/helpers/api/request';

export const transferCompetition = async data => {
  const response = await request({
    url: `competition-transfer`,
    method: 'POST',
    data,
  });

  return response;
};
