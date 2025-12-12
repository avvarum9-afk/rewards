import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import TransactionTable from '../components/TransactionTable';

const mockTransactions = [
  { transactionId: 'TX1001', date: '2025-01-10', amount: 120.75, customerId: 1 },
  { transactionId: 'TX1002', date: '2025-02-15', amount: 75.5, customerId: 1 },
  { transactionId: 'TX2001', date: '2025-01-05', amount: 200, customerId: 2 },
];

describe('TransactionTable Component', () => {
  test('renders table headers correctly', () => {
    render(<TransactionTable transactions={mockTransactions} />);
    
    expect(screen.getByText('Transaction ID')).toBeInTheDocument();
    expect(screen.getByText('Date')).toBeInTheDocument();
    expect(screen.getByText('Amount')).toBeInTheDocument();
    expect(screen.getByText('Points')).toBeInTheDocument();
  });

  test('renders transaction data correctly', () => {
    render(<TransactionTable transactions={mockTransactions} />);
    
    expect(screen.getByText('TX1001')).toBeInTheDocument();
    expect(screen.getByText('2025-01-10')).toBeInTheDocument();
    expect(screen.getByText('120.75')).toBeInTheDocument();
  });

  test('calculates and displays reward points correctly', () => {
    render(<TransactionTable transactions={mockTransactions} />);
    
    // 120.75 should give 91 points (floor(2 * (120.75 - 100) + 1 * 50))
    const rows = screen.getAllByRole('row');
    expect(rows[1]).toHaveTextContent('91');
    
    // 75.5 should give 25 points (floor(1 * (75.5 - 50)))
    expect(rows[2]).toHaveTextContent('25');
    
    // 200 should give 250 points (2 * (200 - 100) + 1 * 50)
    expect(rows[3]).toHaveTextContent('250');
  });

  test('displays "No transactions" message when transactions array is empty', () => {
    render(<TransactionTable transactions={[]} />);
    
    expect(screen.getByText('No transactions')).toBeInTheDocument();
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });

  test('displays "No transactions" message when transactions is null', () => {
    render(<TransactionTable transactions={null} />);
    
    expect(screen.getByText('No transactions')).toBeInTheDocument();
  });

  test('renders correct number of transaction rows', () => {
    render(<TransactionTable transactions={mockTransactions} />);
    
    const rows = screen.getAllByRole('row');
    // 1 header row + 3 data rows
    expect(rows).toHaveLength(4);
  });

  test('renders transactions in order', () => {
    render(<TransactionTable transactions={mockTransactions} />);
    
    const rows = screen.getAllByRole('row');
    expect(rows[1]).toHaveTextContent('TX1001');
    expect(rows[2]).toHaveTextContent('TX1002');
    expect(rows[3]).toHaveTextContent('TX2001');
  });
});
