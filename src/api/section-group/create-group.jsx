import { request } from '../../helpers/api/request';

export const createSectionGroup = async data => {
  const response = await request({
    url: `section-price`,
    method: 'POST',
    data,
  });

  return response;
};
