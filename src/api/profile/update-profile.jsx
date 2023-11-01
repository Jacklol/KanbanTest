import { request } from '@/helpers/api/request';

export const updateProfile = async ({
  name,
  status,
  phone,
  code,
  hashedRt,
  authCode,
  email,
  country,
  town,
  surname,
  additionalInformation,
}) => {
  const response = await request({
    url: `profile`,
    method: 'PATCH',
    data: {
      name,
      status,
      phone,
      code,
      hashedRt,
      authCode,
      email,
      country,
      town,
      surname,
      additionalInformation,
    },
  });
  console.log('response', response)

  return response;
};
