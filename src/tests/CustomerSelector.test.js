import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import CustomerSelector from '../components/CustomerSelector';

const mockTransactions = [
  { customerId: 1, customerName: 'John Doe', transactionId: 'TX1', amount: 100, date: '2025-01-01' },
  { customerId: 1, customerName: 'John Doe', transactionId: 'TX2', amount: 150, date: '2025-01-02' },
  { customerId: 2, customerName: 'Jane Smith', transactionId: 'TX3', amount: 200, date: '2025-01-03' },
  { customerId: 3, customerName: 'Alice Johnson', transactionId: 'TX4', amount: 75, date: '2025-01-04' },
];

describe('CustomerSelector Component', () => {
  test('renders customer selector with label', () => {
    const mockOnChange = jest.fn();
    render(<CustomerSelector transactions={mockTransactions} value={null} onChange={mockOnChange} />);
    
    expect(screen.getByText(/Customer:/i)).toBeInTheDocument();
  });

  test('displays "All" option by default', () => {
    const mockOnChange = jest.fn();
    render(<CustomerSelector transactions={mockTransactions} value={null} onChange={mockOnChange} />);
    
    expect(screen.getByRole('option', { name: 'All' })).toBeInTheDocument();
  });

  test('renders unique customers from transactions', () => {
    const mockOnChange = jest.fn();
    render(<CustomerSelector transactions={mockTransactions} value={null} onChange={mockOnChange} />);
    
    expect(screen.getByRole('option', { name: 'John Doe' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Jane Smith' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Alice Johnson' })).toBeInTheDocument();
  });

  test('calls onChange with customer ID when a customer is selected', () => {
    const mockOnChange = jest.fn();
    render(<CustomerSelector transactions={mockTransactions} value={null} onChange={mockOnChange} />);
    
    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: '2' } });
    
    expect(mockOnChange).toHaveBeenCalledWith(2);
  });

  test('calls onChange with null when "All" is selected', () => {
    const mockOnChange = jest.fn();
    render(<CustomerSelector transactions={mockTransactions} value={1} onChange={mockOnChange} />);
    
    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: '' } });
    
    expect(mockOnChange).toHaveBeenCalledWith(null);
  });

  test('displays selected customer value correctly', () => {
    const mockOnChange = jest.fn();
    render(<CustomerSelector transactions={mockTransactions} value={2} onChange={mockOnChange} />);
    
    const select = screen.getByRole('combobox');
    expect(select).toHaveValue('2');
  });

  test('handles empty transactions array', () => {
    const mockOnChange = jest.fn();
    render(<CustomerSelector transactions={[]} value={null} onChange={mockOnChange} />);
    
    expect(screen.getByRole('option', { name: 'All' })).toBeInTheDocument();
    expect(screen.getAllByRole('option')).toHaveLength(1);
  });
});
