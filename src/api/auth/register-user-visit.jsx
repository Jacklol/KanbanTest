import { request } from '@/helpers/api/request';

export const registerUserVisit = async ({ cabinetId, device }) =>
  request({
    url: `visit`,
    method: 'POST',
    data: {
      cabinetId,
      device,
    },
  });
