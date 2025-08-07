import { request } from '@/helpers/api/request';

export const cancelDeleteCabinet = async ({ id }) => {
  const response = await request({
    url: `competition-cabinet/cancel-delete/${id}`,
    method: 'GET',
  });

  return response;
};
