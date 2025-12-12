import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { calculateRewardPoints } from '../helpers/rewardCalculator';

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 24px;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

  th {
    padding: 16px;
    text-align: left;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    font-weight: 600;
    text-transform: uppercase;
    font-size: 0.85rem;
    letter-spacing: 0.5px;
  }

  td {
    padding: 14px 16px;
    border-bottom: 1px solid #e2e8f0;
    color: #4a5568;
  }

  tbody tr {
    transition: background-color 0.2s ease;
  }

  tbody tr:hover {
    background-color: #f7fafc;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }
`;

const NoDataMessage = styled.div`
  text-align: center;
  padding: 40px;
  color: #fff;
  font-size: 1.1rem;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  margin-top: 24px;
`;

export default function TransactionTable({ transactions }) {
  if (!transactions || transactions.length === 0) return <NoDataMessage>No transactions</NoDataMessage>;

  return (
    <Table>
      <thead>
        <tr>
          <th>Transaction ID</th>
          <th>Date</th>
          <th>Amount</th>
          <th>Points</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((t) => (
          <tr key={t.transactionId}>
            <td>{t.transactionId}</td>
            <td>{t.date}</td>
            <td>{t.amount}</td>
            <td>{calculateRewardPoints(t.amount)}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

TransactionTable.propTypes = {
  transactions: PropTypes.array.isRequired
};
