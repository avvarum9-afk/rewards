export const toMonth = (d) => {
  const date = new Date(d);
  return date.getMonth() + 1;
};

export const toYear = (d) => new Date(d).getFullYear();

export const formatDate = (d) => new Date(d).toISOString().split('T')[0];

export const lastNMonths = (n = 3) => {
  const now = new Date();
  const list = [];
  for (let i = 0; i < n; i++) {
    const dt = new Date(now.getFullYear(), now.getMonth() - i, 1);
    list.push({ month: dt.getMonth() + 1, year: dt.getFullYear() });
  }
  return list;
};
