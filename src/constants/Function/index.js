import { userCardMonthDate } from '../Component';

export const getFormatDate = (dateStr, isHours, feedback) => {
  if (dateStr) {
    const date = new Date(dateStr);

    const day = date?.getDate()?.toString()?.padStart(2, '0');
    const month = (date?.getMonth() + 1)?.toString()?.padStart(2, '0');
    const year = date?.getFullYear()?.toString();
    const hours = date?.getHours()?.toString()?.padStart(2, '0');
    const minutes = date?.getMinutes()?.toString()?.padStart(2, '0');
    if (!isHours && !feedback) {
      return `${day}.${month}.${year} ${hours}:${minutes}`;
    } else if (feedback) {
      const isMonth = userCardMonthDate[month - 1];
      return `${day} ${isMonth} ${hours}:${minutes}`;
    } else {
      return ` ${day}.${month}.${year}`;
    }
  } else {
    return;
  }
};

export const getFormatDateHours = (dateStr) => {
  const date = new Date(dateStr);

  const hours = date?.getHours()?.toString()?.padStart(2, '0');
  const minutes = date?.getMinutes()?.toString()?.padStart(2, '0');

  return `${hours}:${minutes}`;
};

export const getFormatDateDayMonthYear = () => {
  const date = new Date();
  const day = date?.getDate()?.toString()?.padStart(2, '0');
  const month = (date?.getMonth() + 1)?.toString()?.padStart(2, '0');
  const year = date?.getFullYear()?.toString();

  return ` ${day}.${month}.${year}`;
};
