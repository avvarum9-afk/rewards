import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { sumPoints } from '../helpers/rewardCalculator';

const Box = styled.div`
  margin-top: 24px;
  padding: 24px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  display: flex;
  gap: 40px;
  flex-wrap: wrap;
`;

const SummarySection = styled.div`
  flex: 1;
  min-width: 200px;
`;

const SectionTitle = styled.strong`
  display: block;
  color: #2d3748;
  font-size: 1rem;
  margin-bottom: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 700;
`;

const SectionValue = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: #667eea;
  margin-top: 8px;
`;

const MonthList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const MonthItem = styled.li`
  padding: 8px 0;
  color: #4a5568;
  font-size: 0.95rem;
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #e2e8f0;

  &:last-child {
    border-bottom: none;
  }
`;

export default function RewardSummary({ transactions }) {
  const totalPoints = sumPoints(transactions);

  const grouped = transactions.reduce((acc, t) => {
    const date = new Date(t.date);
    const key = `${date.getFullYear()}-${date.getMonth() + 1}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(t);
    return acc;
  }, {});

  return (
    <Box>
      <SummarySection>
        <SectionTitle>Total Points</SectionTitle>
        <SectionValue>{totalPoints}</SectionValue>
      </SummarySection>

      <SummarySection>
        <SectionTitle>Monthly Breakdown</SectionTitle>
        <MonthList>
          {Object.entries(grouped).map(([k, arr]) => (
            <MonthItem key={k}>
              {k}: {sumPoints(arr)}
            </MonthItem>
          ))}
        </MonthList>
      </SummarySection>
    </Box>
  );
}

RewardSummary.propTypes = {
  transactions: PropTypes.array.isRequired
};
