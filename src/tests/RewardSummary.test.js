import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import RewardSummary from '../components/RewardSummary';

const mockTransactions = [
  { transactionId: 'TX1', date: '2025-01-10', amount: 120, customerId: 1 },
  { transactionId: 'TX2', date: '2025-01-15', amount: 75, customerId: 1 },
  { transactionId: 'TX3', date: '2025-02-05', amount: 200, customerId: 2 },
  { transactionId: 'TX4', date: '2025-02-10', amount: 100, customerId: 1 },
];

describe('RewardSummary Component', () => {
  test('renders Total Points section', () => {
    render(<RewardSummary transactions={mockTransactions} />);
    
    expect(screen.getByText('Total Points')).toBeInTheDocument();
  });

  test('renders Monthly Breakdown section', () => {
    render(<RewardSummary transactions={mockTransactions} />);
    
    expect(screen.getByText('Monthly Breakdown')).toBeInTheDocument();
  });

  test('calculates total points correctly', () => {
    render(<RewardSummary transactions={mockTransactions} />);
    
    // 120 = 90, 75 = 25, 200 = 250, 100 = 50
    // Total = 415
    const totalPointsSection = screen.getByText('Total Points').parentElement;
    expect(totalPointsSection).toHaveTextContent('415');
  });

  test('displays monthly breakdown correctly', () => {
    render(<RewardSummary transactions={mockTransactions} />);
    
    // January (2025-1): 120 (90) + 75 (25) = 115
    expect(screen.getByText(/2025-1:/)).toHaveTextContent('115');
    
    // February (2025-2): 200 (250) + 100 (50) = 300
    expect(screen.getByText(/2025-2:/)).toHaveTextContent('300');
  });

  test('handles empty transactions array', () => {
    render(<RewardSummary transactions={[]} />);
    
    expect(screen.getByText('Total Points')).toBeInTheDocument();
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  test('groups transactions by month correctly', () => {
    render(<RewardSummary transactions={mockTransactions} />);
    
    const monthlyItems = screen.getAllByRole('listitem');
    expect(monthlyItems).toHaveLength(2); // 2 different months
  });

  test('displays zero points for transactions under $50', () => {
    const lowValueTransactions = [
      { transactionId: 'TX1', date: '2025-01-10', amount: 40, customerId: 1 },
      { transactionId: 'TX2', date: '2025-01-15', amount: 30, customerId: 1 },
    ];
    
    render(<RewardSummary transactions={lowValueTransactions} />);
    
    const totalPointsSection = screen.getByText('Total Points').parentElement;
    expect(totalPointsSection).toHaveTextContent('0');
  });

  test('handles single transaction correctly', () => {
    const singleTransaction = [
      { transactionId: 'TX1', date: '2025-03-10', amount: 150, customerId: 1 },
    ];
    
    render(<RewardSummary transactions={singleTransaction} />);
    
    // 150 = 2 * (150 - 100) + 1 * (100 - 50) = 100 + 50 = 150
    const totalPointsSection = screen.getByText('Total Points').parentElement;
    expect(totalPointsSection).toHaveTextContent('150');
    
    expect(screen.getByText(/2025-3:/)).toHaveTextContent('150');
  });
});
