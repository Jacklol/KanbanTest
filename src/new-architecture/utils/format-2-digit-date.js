export const format2DigitDate = openUntillDate => {
  if (openUntillDate) {
    return new Date(openUntillDate).toLocaleDateString('en-US', {
      year: '2-digit',
      month: '2-digit',
    });
  }
  return '00/00';
};
