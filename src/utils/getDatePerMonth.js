export const getDatePerMonth = (month) => {
  const datePerMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return datePerMonth[month - 1];
};