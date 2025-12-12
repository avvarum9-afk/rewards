export const calculateRewardPoints = (amount) => {
  if (typeof amount !== 'number' || isNaN(amount) || amount <= 0) return 0;

  let points = 0;
  if (amount > 100) {
    points += (amount - 100) * 2;
    points += 50 * 1;
  } else if (amount > 50) {
    points += (amount - 50) * 1;
  }

  return Math.floor(points);
};

export const calculatePointsPerTransaction = (transactions = []) =>
  transactions.map((t) => ({ ...t, points: calculateRewardPoints(t.amount) }));

export const sumPoints = (transactions = []) =>
  transactions.reduce((acc, t) => acc + calculateRewardPoints(t.amount), 0);
