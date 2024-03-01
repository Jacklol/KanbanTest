export const formatCreditCardNumber = cardNumber => {
  const cleanCardNumber = cardNumber.replaceAll(/\s/g, '');
  const formattedCardNumber = cleanCardNumber.replaceAll(/(\d{4})/g, '$1 ');
  return formattedCardNumber.trim();
};
