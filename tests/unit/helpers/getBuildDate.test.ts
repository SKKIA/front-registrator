import { getBuildDate } from "@/helpers/getBuildDate";
import { expect, it, describe } from "@jest/globals";

describe('getBuildDate', () => {
  const originalEnv = process.env;

  afterEach(() => {
    // Restore original environment
    process.env = { ...originalEnv };
  });

  it('should return "dev" when NEXT_PUBLIC_BUILD_DATE is not set', () => {
    // Remove the environment variable
    delete process.env.NEXT_PUBLIC_BUILD_DATE;
    
    const result = getBuildDate();
    
    expect(result).toBe('dev');
  });

  it('should return formatted date when NEXT_PUBLIC_BUILD_DATE is set with valid date', () => {
    // Set a test date
    process.env.NEXT_PUBLIC_BUILD_DATE = '2025-08-02T21:55:00Z';
    
    const result = getBuildDate();
    
    // Should return a formatted date string (not "dev")
    expect(result).not.toBe('dev');
    expect(typeof result).toBe('string');
    expect(result.length).toBeGreaterThan(0);
  });

  it('should return raw value when NEXT_PUBLIC_BUILD_DATE is set with invalid date', () => {
    // Set an invalid date
    const invalidDate = 'invalid-date-string';
    process.env.NEXT_PUBLIC_BUILD_DATE = invalidDate;
    
    const result = getBuildDate();
    
    expect(result).toBe(invalidDate);
  });

  it('should return formatted date when NEXT_PUBLIC_BUILD_DATE is set with ISO string', () => {
    // Set a valid ISO date string
    process.env.NEXT_PUBLIC_BUILD_DATE = '2025-08-02T21:55:30.123Z';
    
    const result = getBuildDate();
    
    // Should return a formatted date string
    expect(result).not.toBe('dev');
    expect(typeof result).toBe('string');
    // Should contain date components
    expect(result).toMatch(/\d{2}\.\d{2}\.\d{4}/); // DD.MM.YYYY format
  });
});