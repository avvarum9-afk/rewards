import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import RewardsDashboard from '../pages/RewardsDashboard';
import { fetchTransactions } from '../api/transactionsApi';

jest.mock('../api/transactionsApi');

const today = new Date();
const currentYear = today.getFullYear();
const currentMonth = today.getMonth() + 1;

const mockTransactions = [
  { customerId: 1, customerName: 'John Doe', transactionId: 'TX1', amount: 120, date: `${currentYear}-${String(currentMonth).padStart(2, '0')}-10` },
  { customerId: 1, customerName: 'John Doe', transactionId: 'TX2', amount: 75, date: `${currentYear}-${String(currentMonth).padStart(2, '0')}-15` },
  { customerId: 2, customerName: 'Jane Smith', transactionId: 'TX3', amount: 200, date: `${currentYear}-${String(currentMonth).padStart(2, '0')}-05` },
];

describe('RewardsDashboard Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('displays loading message initially', () => {
    fetchTransactions.mockImplementation(() => new Promise(() => {}));
    render(<RewardsDashboard />);
    
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  test('displays dashboard title after loading', async () => {
    fetchTransactions.mockResolvedValue(mockTransactions);
    render(<RewardsDashboard />);
    
    await waitFor(() => {
      expect(screen.getByText('Rewards Dashboard')).toBeInTheDocument();
    });
  });

  test('renders all filter components after loading', async () => {
    fetchTransactions.mockResolvedValue(mockTransactions);
    render(<RewardsDashboard />);
    
    await waitFor(() => {
      expect(screen.getByText(/Customer:/i)).toBeInTheDocument();
      expect(screen.getByText(/Month:/i)).toBeInTheDocument();
      expect(screen.getByText(/Year:/i)).toBeInTheDocument();
    });
  });

  test('renders TransactionTable component after loading', async () => {
    fetchTransactions.mockResolvedValue(mockTransactions);
    render(<RewardsDashboard />);
    
    await waitFor(() => {
      expect(screen.getByText('Transaction ID')).toBeInTheDocument();
    });
  });

  test('renders RewardSummary component after loading', async () => {
    fetchTransactions.mockResolvedValue(mockTransactions);
    render(<RewardsDashboard />);
    
    await waitFor(() => {
      expect(screen.getByText('Total Points')).toBeInTheDocument();
      expect(screen.getByText('Monthly Breakdown')).toBeInTheDocument();
    });
  });

  test('displays error message when API fails', async () => {
    fetchTransactions.mockRejectedValue(new Error('Network error'));
    render(<RewardsDashboard />);
    
    await waitFor(() => {
      expect(screen.getByText('Network error')).toBeInTheDocument();
    });
  });

  test('displays generic error message when error has no message', async () => {
    fetchTransactions.mockRejectedValue({});
    render(<RewardsDashboard />);
    
    await waitFor(() => {
      expect(screen.getByText('Failed to fetch')).toBeInTheDocument();
    });
  });

  test('calls fetchTransactions on mount', async () => {
    fetchTransactions.mockResolvedValue(mockTransactions);
    render(<RewardsDashboard />);
    
    await waitFor(() => {
      expect(fetchTransactions).toHaveBeenCalledTimes(1);
    });
  });

  test('renders pagination when there are transactions', async () => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth() + 1;
    
    const manyTransactions = Array.from({ length: 20 }, (_, i) => ({
      customerId: 1,
      customerName: 'Test User',
      transactionId: `TX${i}`,
      amount: 100,
      date: `${currentYear}-${String(currentMonth).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
    }));
    
    fetchTransactions.mockResolvedValue(manyTransactions);
    render(<RewardsDashboard />);
    
    await waitFor(() => {
      expect(screen.getByText('Prev')).toBeInTheDocument();
      expect(screen.getByText('Next')).toBeInTheDocument();
    });
  });

  test('displays transactions in table after loading', async () => {
    fetchTransactions.mockResolvedValue(mockTransactions);
    render(<RewardsDashboard />);
    
    await waitFor(() => {
      expect(screen.getByText('TX1')).toBeInTheDocument();
      expect(screen.getByText('TX2')).toBeInTheDocument();
      expect(screen.getByText('TX3')).toBeInTheDocument();
    });
  });
});
