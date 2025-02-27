export const getClubCardData = (cardHolderId, data, attachmentTypes) => ({
  holderId: cardHolderId && `ID: ${cardHolderId?.profileId || ''}`,
  cardIdToShow: cardHolderId ? cardHolderId?.id : data?.id,
  cardId: cardHolderId ? cardHolderId?.id : data?.id,
  logoUrl: cardHolderId
    ? data?.event?.EventAttachment?.find(attachment => attachment.type === attachmentTypes.LOGO)
        ?.imageUrl
    : data?.card?.event?.EventAttachment?.find(
        attachment => attachment.type === attachmentTypes.LOGO,
      )?.imageUrl || '',
  cardDiscount: `${cardHolderId ? data?.cardDiscount : data?.card?.cardDiscount}%` || '',
  profileName: cardHolderId ? cardHolderId?.profile?.name : data?.profile?.name || '',
  openUntill: cardHolderId ? cardHolderId?.openUntill : data?.openUntill,
  activeDate: cardHolderId ? cardHolderId?.activeDate : data?.card?.activeDate,
  cardName: cardHolderId ? data?.name : data?.card?.name || '',
  imageUrl: cardHolderId ? data?.image?.url : data?.card?.image?.url || '',
  receiptConditions: data?.card?.receiptConditions,
  cardPaymentType: data?.card?.cardPaymentType,
  generalInformation: data?.card?.generalInformation,
  agreement: data?.card?.agreement,
  applicationScope: data?.card?.applicationScope,
  useTerms: data?.card?.useTerms,
  eventId: cardHolderId ? data?.eventId : data?.card?.eventId,
  message: cardHolderId && cardHolderId?.message,
  blockedUntill: cardHolderId ? cardHolderId?.blockedUntill : data?.card?.blockedUntill,
  deletedAt: cardHolderId ? cardHolderId?.deletedAt : data?.card?.deletedAt,
  status: cardHolderId ? cardHolderId?.status : data?.status,
  contacts: cardHolderId
    ? cardHolderId?.card?.event?.EventContact
    : data?.card?.event?.EventContact,
});
