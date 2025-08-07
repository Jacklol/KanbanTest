import { request } from '../../helpers/api/request';

export const createGroup = async data => {
  const response = await request({
    url: `section-allowance`,
    method: 'POST',
    data,
  });

  return response;
};
