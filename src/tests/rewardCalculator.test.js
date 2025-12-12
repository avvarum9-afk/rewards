import { calculateRewardPoints } from '../helpers/rewardCalculator';

describe('Reward Calculator', () => {
  test('120 -> 90 points', () => {
    expect(calculateRewardPoints(120)).toBe(90);
  });

  test('75 -> 25 points', () => {
    expect(calculateRewardPoints(75)).toBe(25);
  });

  test('200 -> 250 points', () => {
    expect(calculateRewardPoints(200)).toBe(250);
  });

  test('40 -> 0 points', () => {
    expect(calculateRewardPoints(40)).toBe(0);
  });

  test('0 -> 0 points', () => {
    expect(calculateRewardPoints(0)).toBe(0);
  });

  test('fractional amount 120.75 -> 91 points (floor)', () => {
    expect(calculateRewardPoints(120.75)).toBe(91);
  });
});
