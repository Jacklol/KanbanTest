/* eslint-disable unicorn/no-array-for-each */
/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
import {
  updateCompetitionCabinet,
  updateCompetitionsContacts,
} from '../../../../../../api/competition';

const updateCabinetAndContacts = async (competitionId, fields, contactId) => {
  await Promise.all([
    updateCompetitionCabinet({
      data: {
        name: fields.name,
        description: fields.description,
      },
      id: competitionId,
    }),
    updateCompetitionsContacts({
      id: contactId,
      contactsData: {
        country: fields.contacts.country,
        region: fields.contacts.region,
        district: fields.contacts.district,
        street: fields.contacts.street,
        town: fields.contacts.town,
        mainPhone: fields.contacts.mainPhone,
        mainPhoneStartTime: fields.contacts.mainPhoneStartTime,
        mainPhoneEndTime: fields.contacts.mainPhoneEndTime,
        secondaryPhone: fields.contacts.secondaryPhone,
        secondaryPhoneStartTime: fields.contacts.secondaryPhoneStartTime,
        secondaryPhoneEndTime: fields.contacts.secondaryPhoneEndTime,
        email: fields.contacts.email,
        whatsAppLink: fields.contacts.whatsAppLink,
        telegramLink: fields.contacts.telegramLink,
        viberLink: fields.contacts.viberLink,
        socialPageLink: fields.contacts.socialPageLink,
        websiteLink: fields.contacts.websiteLink,
        secondaryWebsiteLink: fields.contacts.secondaryWebsiteLink,
        coordinates: fields.contacts.coordinates?.split(',').map(i => i.trim()),
      },
    }),
  ]);
};

export const updateCompetition = async (competition, fields) => {
  try {
    const { id: competitionId, contacts } = competition;
    // await clearAllAttachments(competitionId);
    // await uploadGalleryAttachments(competitionId, fields.gallery);
    // await uploadAttachments(competitionId, fields.attachments);
    await updateCabinetAndContacts(competitionId, fields, contacts.id);
    // await dispatch(getCompetitionCabinet({ id: competitionId }));
  } catch (error) {
    console.error(error);
  }
};
