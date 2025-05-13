/* eslint-disable no-console */
/* eslint-disable no-shadow */
/* eslint-disable unicorn/no-array-for-each */
/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
import { getEvent as getEventAction } from '../../../../../../actions/event';
import { updateContacts } from '../../../../../../api/contacts';
import { updateEvent } from '../../../../../../api/event';

async function updateEventData(object, fields) {
  try {
    await updateEvent({
      dataObj: {
        name: fields?.name,
        description: fields?.description,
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
    });
  } catch (error) {
    console.error('Ошибка при обновлении данных события:', error);
  }
}

async function updateContactsData(object, fields) {
  try {
    await updateContacts({
      id: object?.EventContact?.id,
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
        coordinates: fields?.contacts?.coordinates?.split(',')?.map(i => i.trim()),
      },
    });
  } catch (error) {
    console.error('Ошибка при обновлении контактов:', error);
  }
}

const updateProfile = async (dispatch, object, fields) => {
  try {
    await updateEventData(object, fields);
    await updateContactsData(object, fields);
    await dispatch(getEventAction({ id: object?.id }));
  } catch (error) {
    console.error('Ошибка при обновлении профиля:', error);
  }
};

export { updateContactsData, updateEventData, updateProfile };
