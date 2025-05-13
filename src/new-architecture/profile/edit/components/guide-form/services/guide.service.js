/* eslint-disable unicorn/no-array-for-each */
/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
import { updateGuideCabinet, updateGuidesContacts } from '../../../../../../api/guide';

export async function updateGuideCabinetService(guideId, fields) {
  return updateGuideCabinet({
    data: {
      name: fields?.name,
      description: fields?.description,
    },
    id: guideId,
  });
}

export async function updateGuideContactsService(contactId, contactFields) {
  return updateGuidesContacts({
    id: contactId,
    contactsData: {
      country: contactFields?.country,
      region: contactFields?.region,
      district: contactFields?.district,
      street: contactFields?.street,
      town: contactFields?.town,
      mainPhone: contactFields?.mainPhone,
      mainPhoneStartTime: contactFields?.mainPhoneStartTime,
      mainPhoneEndTime: contactFields?.mainPhoneEndTime,
      secondaryPhone: contactFields?.secondaryPhone,
      secondaryPhoneStartTime: contactFields?.secondaryPhoneStartTime,
      secondaryPhoneEndTime: contactFields?.secondaryPhoneEndTime,
      email: contactFields?.email,
      whatsAppLink: contactFields?.whatsAppLink,
      telegramLink: contactFields?.telegramLink,
      viberLink: contactFields?.viberLink,
      socialPageLink: contactFields?.socialPageLink,
      websiteLink: contactFields?.websiteLink,
      secondaryWebsiteLink: contactFields?.secondaryWebsiteLink,
      coordinates: contactFields?.coordinates?.split(',')?.map(i => i.trim()),
    },
  });
}

export const updateGuide = async (guide, fields) => {
  try {
    await updateGuideCabinetService(guide?.id, fields);
    await updateGuideContactsService(guide?.contact?.id, fields.contact);
  } catch (error) {
    console.error(error);
  }
};
