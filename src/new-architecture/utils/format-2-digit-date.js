import { format } from 'date-fns';

export const format2DigitDate = openUntillDate => {
  if (openUntillDate) {
    return format(new Date(openUntillDate), 'MM/yy');
  }
  return '00/00';
};
