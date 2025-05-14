import { request } from '@/helpers/api/request';

export const registerUserVisit = async ({ cabinetId, device, cabinetType }) =>
  request({
    url: `visit`,
    method: 'POST',
    data: {
      cabinetId,
      device,
      cabinetType,
    },
  });
