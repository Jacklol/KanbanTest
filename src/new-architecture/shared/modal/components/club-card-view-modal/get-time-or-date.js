const formatDate = (day, month, year, selectionsDate) => {
  if (!day || !month || !year || !selectionsDate) return '';

  const formattedDay = +day < 10 && day.length < 2 ? `0${day}` : day;
  const monthIndex = selectionsDate.month.indexOf(month) + 1;
  const formattedMonth = monthIndex < 10 ? `0${monthIndex}` : `${monthIndex}`;
  const formattedYear = String(year).slice(2, 4);

  return `${formattedDay}.${formattedMonth}.${formattedYear}`;
};

export const getTimeOrDate = (el, time, endTime, startDate, endDate, selectionsDate) => {
  if (!el?.id) return '';

  switch (el.id) {
    case 1: {
      return time?.hour || '';
    }
    case 3: {
      return endTime?.hour || '';
    }
    case 2: {
      return formatDate(startDate?.day, startDate?.month, startDate?.year, selectionsDate);
    }
    default: {
      return formatDate(endDate?.day, endDate?.month, endDate?.year, selectionsDate);
    }
  }
};
