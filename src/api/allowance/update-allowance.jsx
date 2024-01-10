import { request } from '../../helpers/api/request';

export const updateAllowance = async ({ allowanceId }) => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `section-allowance/${allowanceId}`,
    method: 'PUT',
  });

  return response;
};
