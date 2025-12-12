import React, { useEffect, useMemo, useState, Suspense, lazy } from 'react';
import styled from 'styled-components';
import { fetchTransactions } from '../api/transactionsApi';
import logger from '../logger/logger';
import { lastNMonths } from '../helpers/dateUtils';

const CustomerSelector = lazy(() => import('../components/CustomerSelector'));
const MonthFilter = lazy(() => import('../components/MonthFilter'));
const YearFilter = lazy(() => import('../components/YearFilter'));
const TransactionTable = lazy(() => import('../components/TransactionTable'));
const RewardSummary = lazy(() => import('../components/RewardSummary'));
const Pagination = lazy(() => import('../components/Pagination'));

const PAGE_SIZE = 8;

const Container = styled.div`
  padding: 40px;
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h1`
  color: #fff;
  font-size: 2.5rem;
  margin-bottom: 30px;
  text-align: center;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
`;

const FilterContainer = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  background: rgba(255, 255, 255, 0.95);
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
  flex-wrap: wrap;

  label {
    font-weight: 600;
    color: #4a5568;
    display: flex;
    align-items: center;
  }
`;

const LoadingMessage = styled.div`
  text-align: center;
  padding: 40px;
  font-size: 1.5rem;
  color: #fff;
`;

const ErrorMessage = styled.div`
  color: #fff;
  background: #e53e3e;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  font-weight: 600;
  margin: 20px;
`;

const ComponentLoader = styled.div`
  padding: 20px;
  text-align: center;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
`;

export default function RewardsDashboard() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const last3 = lastNMonths(3);
  const defaultYear = last3[0].year;

  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [selectedYear, setSelectedYear] = useState(defaultYear);

  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    fetchTransactions()
      .then((data) => {
        setTransactions(data);
        logger.info('Transactions loaded', { count: data.length });
      })
      .catch((err) => {
        logger.error('Error loading transactions', err);
        setError(err.message || 'Failed to fetch');
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const t = transactions.filter((tx) => {
      if (selectedCustomer && tx.customerId !== selectedCustomer) return false;
      const dt = new Date(tx.date);
      if (selectedYear && dt.getFullYear() !== selectedYear) return false;
      if (selectedMonth && dt.getMonth() + 1 !== selectedMonth) return false;

      return true;
    });

    if (!selectedMonth && !selectedCustomer) {
      const months = lastNMonths(3).map((m) => `${m.year}-${m.month}`);
      return t.filter((tx) => months.includes(`${new Date(tx.date).getFullYear()}-${new Date(tx.date).getMonth() + 1}`));
    }

    return t;
  }, [transactions, selectedCustomer, selectedMonth, selectedYear]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [selectedCustomer, selectedMonth, selectedYear]);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  if (loading) return <LoadingMessage>Loading...</LoadingMessage>;
  if (error) return <ErrorMessage>{error}</ErrorMessage>;

  return (
    <Container>
      <Title>Rewards Dashboard</Title>

      <Suspense fallback={<ComponentLoader>Loading filters...</ComponentLoader>}>
        <FilterContainer>
          <CustomerSelector transactions={transactions} value={selectedCustomer} onChange={setSelectedCustomer} />
          <MonthFilter value={selectedMonth} onChange={setSelectedMonth} />
          <YearFilter value={selectedYear} onChange={setSelectedYear} />
        </FilterContainer>
      </Suspense>

      <Suspense fallback={<ComponentLoader>Loading summary...</ComponentLoader>}>
        <RewardSummary transactions={filtered} />
      </Suspense>

      <Suspense fallback={<ComponentLoader>Loading transactions...</ComponentLoader>}>
        <TransactionTable transactions={pageItems} />
      </Suspense>

      <Suspense fallback={<ComponentLoader>Loading pagination...</ComponentLoader>}>
        <Pagination page={page} totalPages={totalPages} onPageChange={(p) => setPage(p)} />
      </Suspense>
    </Container>
  );
}
