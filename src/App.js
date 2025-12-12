import React, { Suspense, lazy } from 'react';
import styled from 'styled-components';
import { GlobalStyle } from './styles/globalStyles';

const RewardsDashboard = lazy(() => import('./pages/RewardsDashboard'));

const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const LoadingSpinner = styled.div`
  color: #fff;
  font-size: 1.5rem;
  text-align: center;

  &::after {
    content: '...';
    animation: dots 1.5s steps(4, end) infinite;
  }

  @keyframes dots {
    0%, 20% { content: '.'; }
    40% { content: '..'; }
    60%, 100% { content: '...'; }
  }
`;

const LoadingFallback = () => (
  <LoadingContainer>
    <LoadingSpinner>Loading Rewards Dashboard</LoadingSpinner>
  </LoadingContainer>
);

export default function App() {
  return (
    <>
      <GlobalStyle />
      <Suspense fallback={<LoadingFallback />}>
        <RewardsDashboard />
      </Suspense>
    </>
  );
}
