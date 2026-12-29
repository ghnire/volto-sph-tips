const TIME_ZONE = 'Europe/Amsterdam';

export const sortTips = (items = []) =>
  [...items].sort((a, b) => {
    const idA = a.UID || a['@id'] || '';
    const idB = b.UID || b['@id'] || '';

    return idA < idB ? -1 : idA > idB ? 1 : 0;
  });

export const getAmsterdamDayNumber = (date = new Date()) => {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);

  const values = Object.fromEntries(
    parts.map(({ type, value }) => [type, value]),
  );

  const timestamp = Date.UTC(
    Number(values.year),
    Number(values.month) - 1,
    Number(values.day),
  );

  return Math.floor(timestamp / 86400000);
};

export const getDailyTipIndex = (items = [], date = new Date()) => {
  if (!items.length) {
    return -1;
  }

  const dayNumber = getAmsterdamDayNumber(date);

  return ((dayNumber % items.length) + items.length) % items.length;
};

export const getDailyTip = (items = [], date = new Date()) => {
  if (!items.length) {
    return null;
  }

  const sortedItems = sortTips(items);
  const index = getDailyTipIndex(sortedItems, date);

  return sortedItems[index];
};
