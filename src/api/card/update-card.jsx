import { request } from '../../helpers/api/request';

export const updateCard = async ({ data, id }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `card/${id}`,
    method: 'PUT',
    data,
  });

  return response;
};
