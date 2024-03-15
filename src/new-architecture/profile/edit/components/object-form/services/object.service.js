import { getEvent as getEventAction } from '../../../../../../actions/event';
import { addAttachment, deleteAttachment } from '../../../../../../api/attachment';
import { updateContacts } from '../../../../../../api/contacts';
import { getEvent, updateEvent } from '../../../../../../api/event';
import { urlToBlob } from '../../../../../utils/blob';

export const removeAttachments = async (eventId, type) => {
  const {
    data: { EventAttachment: attachments },
  } = await getEvent({ id: eventId });

  const filtered = attachments?.filter?.(({ type: t }) => t === type);

  if (filtered?.length) {
    await Promise.all(filtered?.map(({ id }) => deleteAttachment({ id })));
  }
};

export const updateProfile = async (dispatch, object, fields) => {
  try {
    console.log('fields', fields);
    // REMOVING ATTACHMENTS
    await Promise.all(
      ['LOGO', 'POSTCARD', 'BANNER', 'GAME', 'RECREATION', 'SERVICE', 'GALLERY'].map(type =>
        removeAttachments(object?.id, type),
      ),
    );

    // UPDATE GALLERY
    if (fields?.gallery?.length) {
      await Promise.all(
        fields?.gallery?.map?.(async (image, index) => {
          if (image?.src) {
            const formData = new FormData();

            formData.append('file', await urlToBlob(image?.src, index));
            formData.append('eventId', object?.id);
            formData.append('type', 'GALLERY');
            await addAttachment(formData);
          }
        }),
      );
    }

    // UPDATE ATTACHMENTS
    if (fields?.attachments?.length) {
      await Promise.all(
        fields?.attachments.map(async image => {
          if (image?.src) {
            const formData = new FormData();
            formData.append('file', await urlToBlob(image?.src));
            formData.append('eventId', object?.id);
            formData.append('type', image?.key?.toUpperCase());
            await addAttachment(formData);
          }
        }),
      );
    }

    // UPDATE OBJECT FIELDS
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
          coordinates: fields?.contacts?.coordinates?.split(',')?.map(i => i?.trim?.()),
        },
      }),
    ]);

    await dispatch(getEventAction({ id: object?.id }));
  } catch {
    console.log('error');
  }
};
