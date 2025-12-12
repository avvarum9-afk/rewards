import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';

const Select = styled.select`
  padding: 10px 14px;
  margin-left: 8px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  background: white;
  font-size: 14px;
  color: #2d3748;
  transition: all 0.2s ease;
  outline: none;

  &:hover {
    border-color: #cbd5e0;
  }

  &:focus {
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

export default function CustomerSelector({ transactions, value, onChange }) {
  const customers = transactions.reduce((acc, t) => {
    if (!acc[t.customerId]) acc[t.customerId] = t.customerName;
    return acc;
  }, {});

  const items = Object.entries(customers).map(([id, name]) => ({ id: Number(id), name }));

  return (
    <label>
      Customer:&nbsp;
      <Select value={value || ''} onChange={(e) => onChange(e.target.value ? Number(e.target.value) : null)}>
        <option value="">All</option>
        {items.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </Select>
    </label>
  );
}

CustomerSelector.propTypes = {
  transactions: PropTypes.array.isRequired,
  value: PropTypes.number,
  onChange: PropTypes.func.isRequired
};
