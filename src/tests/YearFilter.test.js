import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import YearFilter from '../components/YearFilter';

describe('YearFilter Component', () => {
  test('renders year filter with label', () => {
    const mockOnChange = jest.fn();
    render(<YearFilter value={2024} onChange={mockOnChange} />);
    
    expect(screen.getByText(/Year:/i)).toBeInTheDocument();
  });

  test('renders year options from constants', () => {
    const mockOnChange = jest.fn();
    render(<YearFilter value={2024} onChange={mockOnChange} />);
    
    expect(screen.getByRole('option', { name: '2024' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: '2025' })).toBeInTheDocument();
  });

  test('calls onChange with year number when a year is selected', () => {
    const mockOnChange = jest.fn();
    render(<YearFilter value={2024} onChange={mockOnChange} />);
    
    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: '2025' } });
    
    expect(mockOnChange).toHaveBeenCalledWith(2025);
  });

  test('displays selected year value correctly', () => {
    const mockOnChange = jest.fn();
    render(<YearFilter value={2024} onChange={mockOnChange} />);
    
    const select = screen.getByRole('combobox');
    expect(select).toHaveValue('2024');
  });

  test('updates when value prop changes', () => {
    const mockOnChange = jest.fn();
    const { rerender } = render(<YearFilter value={2024} onChange={mockOnChange} />);
    
    expect(screen.getByRole('combobox')).toHaveValue('2024');
    
    rerender(<YearFilter value={2025} onChange={mockOnChange} />);
    expect(screen.getByRole('combobox')).toHaveValue('2025');
  });
});
