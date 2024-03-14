import {
  deleteCompetitionAttachment,
  getCompetitionCabinet,
  updateCompetitionCabinet,
  updateCompetitionsContacts,
} from '../../../../../../api/competition';
import { updateContacts } from '../../../../../../api/contacts';
import { getEvent, updateEvent } from '../../../../../../api/event';
// TODO
export const removeAttachments = async (eventId, type) => {
  const {
    data: { attachments },
  } = await getCompetitionCabinet({ id: eventId });

  const filtered = attachments?.filter?.(({ type: t }) => t === type);

  if (filtered?.length) {
    await Promise.all(filtered?.map(({ id }) => deleteCompetitionAttachment({ id })));
  }
};
// TODO
/* export const updateProfile = async (object, fields) => {
  try {
    await Promise.all([
      updateEvent({
        dataObj: {
          name: fields?.name,
          description: fields.description,
          eventType: object?.eventType,
          discipline: object?.discipline,
          discount: object?.discount,
          direction: object?.direction,
          ball: object?.ball,
          participant: object?.participant,
          price: object?.price,
          service: object?.service,
          standing: object?.standing,
          tournament: object?.tournament,
          coordinates: object?.coordinates,
          country: object?.country,
          region: object?.region,
          blockMessage: object?.blockMessage,
        },
        id: object?.id,
      }),
      updateContacts({
        id: object?.id,
        contactsData: {
          country: fields?.contacts?.country,
          region: fields?.contacts?.region,
          district: fields?.contacts?.district,
          street: fields?.contacts?.street,
          town: fields?.contacts?.town,
          termsAndRules: fields?.termsAndRules,
          mainPhone: fields?.contacts?.mainPhone,
          mainPhoneStartTime: fields?.contacts?.mainPhoneStartTime,
          mainPhoneEndTime: fields?.contacts?.mainPhoneEndTime,
          secondaryPhone: fields?.contacts?.secondaryPhone,
          secondaryPhoneStartTime: fields?.contacts?.secondaryPhoneStartTime,
          secondaryPhoneEndTime: fields?.contacts?.secondaryPhoneEndTime,
          email: fields?.contacts?.email,
          whatsAppLink: fields?.contacts?.whatsAppLink,
          telegramLink: fields?.contacts?.telegramLink,
          viberLink: fields?.contacts?.viberLink,
          socialPageLink: fields?.contacts?.socialPageLink,
          websiteLink: fields?.contacts?.websiteLink,
          secondaryWebsiteLink: fields?.contacts?.secondaryWebsiteLink,
          coordinates: fields?.contacts?.coordinates?.split(',')?.map(i => i?.trim?.()),
        },
      }),
    ]);
  } catch {
    console.log('error');
  }
}; */

export const updateCompetition = async (competition, fields) => {
  try {
    await Promise.all([
      updateCompetitionCabinet({
        data: {
          name: fields?.name,
          description: fields?.description,
        },
        id: competition?.id,
      }),
      updateCompetitionsContacts({
        id: competition?.id,
        contactsData: {
          country: fields?.contacts?.country,
          region: fields?.contacts?.region,
          district: fields?.contacts?.district,
          street: fields?.contacts?.street,
          town: fields?.contacts?.town,
          mainPhone: fields?.contacts?.mainPhone,
          mainPhoneStartTime: fields?.contacts?.mainPhoneStartTime,
          mainPhoneEndTime: fields?.contacts?.mainPhoneEndTime,
          secondaryPhone: fields?.contacts?.secondaryPhone,
          secondaryPhoneStartTime: fields?.contacts?.secondaryPhoneStartTime,
          secondaryPhoneEndTime: fields?.contacts?.secondaryPhoneEndTime,
          email: fields?.contacts?.email,
          whatsAppLink: fields?.contacts?.whatsAppLink,
          telegramLink: fields?.contacts?.telegramLink,
          viberLink: fields?.contacts?.viberLink,
          socialPageLink: fields?.contacts?.socialPageLink,
          websiteLink: fields?.contacts?.websiteLink,
          secondaryWebsiteLink: fields?.contacts?.secondaryWebsiteLink,
          coordinates: fields?.contacts?.coordinates?.split(',')?.map(i => i?.trim?.()),
        },
      }),
    ]);
  } catch {
    console.log('error');
  }
};
