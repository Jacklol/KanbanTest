import { selectionsDate, userCardMonthDate } from '../Component';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';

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
      return `${day}.${month}.${year}`;
    }
  } else {
    return;
  }
};

export const getFormatDateHours = dateStr => {
  const date = new Date(dateStr);

  const hours = date?.getHours()?.toString()?.padStart(2, '0');
  const minutes = date?.getMinutes()?.toString()?.padStart(2, '0');

  return `${hours}:${minutes}`;
};

export const getFormatDateDayMonthYear = () => {
  const date = new Date();
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear().toString();

  return `${day}.${month}.${year}`;
};

export const getMinutesString = minutes => {
  const lastDigit = minutes % 10;
  if (lastDigit === 1 && minutes !== 11) {
    return 'минуту';
  } else if ([2, 3, 4].includes(lastDigit) && ![12, 13, 14].includes(minutes)) {
    return 'минуты';
  } else {
    return 'минут';
  }
};

export const saveEmptyFile = fileType => {
  if (fileType === 'EXCEL') {
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet([]);
    XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
    XLSX.writeFile(wb, 'empty.xlsx');
  } else if (fileType === 'PDF') {
    const doc = new jsPDF();
    doc.save('empty.pdf');
  } else if (fileType === 'TXT (1C)') {
    const text = '';
    const filename = 'empty.txt';
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
  }
};

export const formatDate = dateObject => {
  const day = dateObject.day < 10 ? `0${dateObject.day}` : dateObject.day;
  const month = selectionsDate.month.indexOf(dateObject.month) + 1;
  const monthString = month < 10 ? `0${month}` : month;
  const year = String(dateObject.year).slice(2, 4);

  return `${day}.${monthString}.${year}`;
};

export const formatTime = value => {
  const day = value < 10 ? `0${value}` : value;

  return `${day}`;
};

export const getPeriod = (id, time, endTime, startDate, endDate) => {
  const period =
    id === 1 || id === 3
      ? formatTime(id === 1 ? time?.hour : endTime?.hour)
      : formatDate(id === 2 ? startDate : endDate);

  return `${period}`;
};

export const getMonth = date => {
  const month = selectionsDate?.month ? selectionsDate.month.indexOf(date) + 1 : undefined;

  return `${month}`;
};
