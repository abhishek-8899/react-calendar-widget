export const getCalendarDays = (date) => {
  const year = date.getFullYear();
  const month = date.getMonth();

  const totalDays = new Date(
    year,
    month + 1,
    0
  ).getDate();

  const firstDay = new Date(
    year,
    month,
    1
  ).getDay();

  const days = Array.from(
    { length: totalDays },
    (_, i) => i + 1
  );

  return {
    firstDay,
    days,
  };
};