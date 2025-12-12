import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import MonthFilter from '../components/MonthFilter';

describe('MonthFilter Component', () => {
  test('renders month filter with label', () => {
    const mockOnChange = jest.fn();
    render(<MonthFilter value={null} onChange={mockOnChange} />);
    
    expect(screen.getByText(/Month:/i)).toBeInTheDocument();
  });

  test('displays "All" option by default', () => {
    const mockOnChange = jest.fn();
    render(<MonthFilter value={null} onChange={mockOnChange} />);
    
    expect(screen.getByRole('option', { name: 'All' })).toBeInTheDocument();
  });

  test('renders all month options', () => {
    const mockOnChange = jest.fn();
    render(<MonthFilter value={null} onChange={mockOnChange} />);
    
    expect(screen.getByRole('option', { name: 'Jan' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Feb' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Dec' })).toBeInTheDocument();
  });

  test('calls onChange with month number when a month is selected', () => {
    const mockOnChange = jest.fn();
    render(<MonthFilter value={null} onChange={mockOnChange} />);
    
    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: '3' } });
    
    expect(mockOnChange).toHaveBeenCalledWith(3);
  });

  test('calls onChange with null when "All" is selected', () => {
    const mockOnChange = jest.fn();
    render(<MonthFilter value={5} onChange={mockOnChange} />);
    
    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: '' } });
    
    expect(mockOnChange).toHaveBeenCalledWith(null);
  });

  test('displays selected month value correctly', () => {
    const mockOnChange = jest.fn();
    render(<MonthFilter value={6} onChange={mockOnChange} />);
    
    const select = screen.getByRole('combobox');
    expect(select).toHaveValue('6');
  });

  test('displays empty value when value is null', () => {
    const mockOnChange = jest.fn();
    render(<MonthFilter value={null} onChange={mockOnChange} />);
    
    const select = screen.getByRole('combobox');
    expect(select).toHaveValue('');
  });
});
