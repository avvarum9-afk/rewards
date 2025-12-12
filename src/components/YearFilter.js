import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { YEARS } from '../constants/appConstants';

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

export default function YearFilter({ value, onChange }) {
  return (
    <label>
      Year:&nbsp;
      <Select value={value} onChange={(e) => onChange(Number(e.target.value))}>
        {YEARS.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </Select>
    </label>
  );
}

YearFilter.propTypes = {
  value: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired
};
