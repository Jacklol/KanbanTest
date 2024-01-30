import { toFormData } from 'axios';

import { sectionPost } from '../../../../api/section';
import { sectionUpdate } from '../../../../api/section/update-section';
import { request } from '../../../../helpers/api/request';
import { urlToBlob } from '../../../utils/blob';
// import { toFormData } from '../../../utils';
import { mapFieldsToPayload } from '../helpers/sector.helpers';

export const sectorRequest = async (fields, locationId, sectorId) => {
  const formData = toFormData(await mapFieldsToPayload(fields, locationId));

  const { schemas, photos } = fields;

  await Promise.all(
    photos?.map(async ({ src }) => formData.append('images', await urlToBlob(src))),
  );
  await Promise.all(
    schemas?.map(async ({ src }) => formData.append('schemas', await urlToBlob(src))),
  );

  return sectorId ? sectionUpdate(sectorId, formData) : sectionPost(formData);
};

export const propagateSector = async (sector, locationId, startingNumber, endingNumber) => {
  const payload = {
    ...sector,
    locationId,
    startingNumber,
    endingNumber,
  };

  return request({
    url: 'section/copy',
    headers: {
      'Content-Type': 'application/json;',
    },
    method: 'POST',
    data: payload,
  });
};
