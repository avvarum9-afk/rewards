export const fetchTransactions = ({ fail = false, delay = 800 } = {}) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fail) return reject(new Error('Simulated API failure'));

      fetch('/data/transactions.json')
        .then((res) => {
          if (!res.ok) throw new Error('Network response was not ok');
          return res.json();
        })
        .then(resolve)
        .catch((err) => reject(err));
    }, delay);
  });
};
