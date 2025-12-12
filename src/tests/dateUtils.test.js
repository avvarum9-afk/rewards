import { toMonth, toYear, formatDate, lastNMonths } from '../helpers/dateUtils';

describe('dateUtils', () => {
  describe('toMonth', () => {
    test('extracts month from date string', () => {
      expect(toMonth('2025-03-15')).toBe(3);
    });

    test('extracts month from January date', () => {
      expect(toMonth('2025-01-01')).toBe(1);
    });

    test('extracts month from December date', () => {
      expect(toMonth('2024-12-31')).toBe(12);
    });

    test('handles Date object', () => {
      const date = new Date('2025-06-15');
      expect(toMonth(date)).toBe(6);
    });
  });

  describe('toYear', () => {
    test('extracts year from date string', () => {
      expect(toYear('2025-03-15')).toBe(2025);
    });

    test('extracts year from different year', () => {
      expect(toYear('2024-12-31')).toBe(2024);
    });

    test('handles Date object', () => {
      const date = new Date('2023-06-15');
      expect(toYear(date)).toBe(2023);
    });
  });

  describe('formatDate', () => {
    test('formats date to ISO string without time', () => {
      const result = formatDate('2025-03-15T10:30:00');
      expect(result).toBe('2025-03-15');
    });

    test('formats Date object to ISO date string', () => {
      const date = new Date('2025-06-20T15:45:30');
      const result = formatDate(date);
      expect(result).toBe('2025-06-20');
    });

    test('handles date string without time', () => {
      const result = formatDate('2024-12-25');
      expect(result).toMatch(/2024-12-2[45]/);
    });
  });

  describe('lastNMonths', () => {
    beforeEach(() => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2025-12-12'));
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    test('returns last 3 months by default', () => {
      const result = lastNMonths();
      
      expect(result).toHaveLength(3);
      expect(result).toEqual([
        { month: 12, year: 2025 },
        { month: 11, year: 2025 },
        { month: 10, year: 2025 }
      ]);
    });

    test('returns specified number of months', () => {
      const result = lastNMonths(5);
      
      expect(result).toHaveLength(5);
      expect(result).toEqual([
        { month: 12, year: 2025 },
        { month: 11, year: 2025 },
        { month: 10, year: 2025 },
        { month: 9, year: 2025 },
        { month: 8, year: 2025 }
      ]);
    });

    test('returns single month when n=1', () => {
      const result = lastNMonths(1);
      
      expect(result).toHaveLength(1);
      expect(result).toEqual([
        { month: 12, year: 2025 }
      ]);
    });

    test('handles year boundary correctly', () => {
      jest.setSystemTime(new Date('2025-01-15'));
      
      const result = lastNMonths(3);
      
      expect(result).toHaveLength(3);
      expect(result).toEqual([
        { month: 1, year: 2025 },
        { month: 12, year: 2024 },
        { month: 11, year: 2024 }
      ]);
    });

    test('handles multiple year boundaries', () => {
      jest.setSystemTime(new Date('2025-02-10'));
      
      const result = lastNMonths(6);
      
      expect(result).toHaveLength(6);
      expect(result).toEqual([
        { month: 2, year: 2025 },
        { month: 1, year: 2025 },
        { month: 12, year: 2024 },
        { month: 11, year: 2024 },
        { month: 10, year: 2024 },
        { month: 9, year: 2024 }
      ]);
    });

    test('returns empty array when n=0', () => {
      const result = lastNMonths(0);
      
      expect(result).toHaveLength(0);
      expect(result).toEqual([]);
    });

    test('returns correct months for current month in middle of year', () => {
      jest.setSystemTime(new Date('2025-06-15'));
      
      const result = lastNMonths(4);
      
      expect(result).toEqual([
        { month: 6, year: 2025 },
        { month: 5, year: 2025 },
        { month: 4, year: 2025 },
        { month: 3, year: 2025 }
      ]);
    });
  });
});
