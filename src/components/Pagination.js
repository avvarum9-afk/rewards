import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';

const PaginationContainer = styled.div`
  margin-top: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
`;

const PaginationButton = styled.button`
  padding: 10px 20px;
  background: white;
  border: 2px solid #667eea;
  border-radius: 8px;
  color: #667eea;
  font-weight: 600;
  font-size: 14px;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: #667eea;
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(102, 126, 234, 0.3);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    border-color: #cbd5e0;
    color: #cbd5e0;
    background: #f7fafc;
  }
`;

const PageInfo = styled.span`
  margin: 0 16px;
  font-weight: 600;
  color: white;
  font-size: 1rem;
  background: rgba(255, 255, 255, 0.2);
  padding: 8px 16px;
  border-radius: 8px;
`;

export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <PaginationContainer>
      <PaginationButton onClick={() => onPageChange(page - 1)} disabled={page <= 1}>
        Prev
      </PaginationButton>
      <PageInfo>
        {page} / {totalPages}
      </PageInfo>
      <PaginationButton onClick={() => onPageChange(page + 1)} disabled={page >= totalPages}>
        Next
      </PaginationButton>
    </PaginationContainer>
  );
}

Pagination.propTypes = {
  page: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired
};
