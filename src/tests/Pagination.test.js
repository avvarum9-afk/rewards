import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Pagination from '../components/Pagination';

describe('Pagination Component', () => {
  test('renders pagination with page info', () => {
    const mockOnPageChange = jest.fn();
    render(<Pagination page={1} totalPages={5} onPageChange={mockOnPageChange} />);
    
    expect(screen.getByText('1 / 5')).toBeInTheDocument();
  });

  test('renders Prev and Next buttons', () => {
    const mockOnPageChange = jest.fn();
    render(<Pagination page={2} totalPages={5} onPageChange={mockOnPageChange} />);
    
    expect(screen.getByText('Prev')).toBeInTheDocument();
    expect(screen.getByText('Next')).toBeInTheDocument();
  });

  test('calls onPageChange with decremented page when Prev is clicked', () => {
    const mockOnPageChange = jest.fn();
    render(<Pagination page={3} totalPages={5} onPageChange={mockOnPageChange} />);
    
    const prevButton = screen.getByText('Prev');
    fireEvent.click(prevButton);
    
    expect(mockOnPageChange).toHaveBeenCalledWith(2);
  });

  test('calls onPageChange with incremented page when Next is clicked', () => {
    const mockOnPageChange = jest.fn();
    render(<Pagination page={2} totalPages={5} onPageChange={mockOnPageChange} />);
    
    const nextButton = screen.getByText('Next');
    fireEvent.click(nextButton);
    
    expect(mockOnPageChange).toHaveBeenCalledWith(3);
  });

  test('disables Prev button on first page', () => {
    const mockOnPageChange = jest.fn();
    render(<Pagination page={1} totalPages={5} onPageChange={mockOnPageChange} />);
    
    const prevButton = screen.getByText('Prev');
    expect(prevButton).toBeDisabled();
  });

  test('disables Next button on last page', () => {
    const mockOnPageChange = jest.fn();
    render(<Pagination page={5} totalPages={5} onPageChange={mockOnPageChange} />);
    
    const nextButton = screen.getByText('Next');
    expect(nextButton).toBeDisabled();
  });

  test('enables both buttons on middle page', () => {
    const mockOnPageChange = jest.fn();
    render(<Pagination page={3} totalPages={5} onPageChange={mockOnPageChange} />);
    
    const prevButton = screen.getByText('Prev');
    const nextButton = screen.getByText('Next');
    
    expect(prevButton).not.toBeDisabled();
    expect(nextButton).not.toBeDisabled();
  });

  test('does not render when totalPages is 1', () => {
    const mockOnPageChange = jest.fn();
    const { container } = render(<Pagination page={1} totalPages={1} onPageChange={mockOnPageChange} />);
    
    expect(container.firstChild).toBeNull();
  });

  test('does not render when totalPages is less than 1', () => {
    const mockOnPageChange = jest.fn();
    const { container } = render(<Pagination page={1} totalPages={0} onPageChange={mockOnPageChange} />);
    
    expect(container.firstChild).toBeNull();
  });

  test('displays correct page info for different pages', () => {
    const mockOnPageChange = jest.fn();
    const { rerender } = render(<Pagination page={1} totalPages={10} onPageChange={mockOnPageChange} />);
    
    expect(screen.getByText('1 / 10')).toBeInTheDocument();
    
    rerender(<Pagination page={7} totalPages={10} onPageChange={mockOnPageChange} />);
    expect(screen.getByText('7 / 10')).toBeInTheDocument();
  });
});
