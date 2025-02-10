import { formatMeasurement } from "@/helpers/formatMeasurement";
import {expect, it, describe} from "@jest/globals";

describe('formatMeasurement', () => {

    it('should format large value with appropriate SI prefix', () => {
      const value = 1500000; // 1.5 million
      const unit = 'Вт';
  
      const result = formatMeasurement(value, unit);
  
      expect(result).toBe('1.5 МВт');
    });

  it('correct rounding', () => {
    const value = 1230;
    const unit = 'Вт';

    const result = formatMeasurement(value, unit);

    expect(result).toBe('1.23 кВт');
  });

    it('should format zero value without prefix', () => {
      const value = 0;
      const unit = 'Вт';
  
      const result = formatMeasurement(value, unit);
  
      expect(result).toBe('0 Вт');
    });

    it('should format 1500 as "1.500 кВт" using kilo prefix', () => {
      const value = 1500;
      const unit = 'Вт';

      const result = formatMeasurement(value, unit);

      expect(result).toBe('1.5 кВт');
    });

    it('should round value to three decimal places when formatting', () => {
      const value = 1.2345;
      const unit = 'Вт';

      const result = formatMeasurement(value, unit);

      expect(result).toBe('1.235 Вт');
    });

    it('should format 1000000 as "1.000 МВт" when given value is exactly at the mega threshold', () => {
      const value = 1000000;
      const unit = 'Вт';

      const result = formatMeasurement(value, unit);

      expect(result).toBe('1 МВт');
    });

    it('should use higher prefix when value is at exact threshold', () => {
      const value = 1000; // exact threshold for kilo
      const unit = 'Вт';

      const result = formatMeasurement(value, unit);

      expect(result).toBe('1 кВт');
    });

    it('should format negative value with appropriate SI prefix', () => {
      const value = -1500;
      const unit = 'Вт';

      const result = formatMeasurement(value, unit);

      expect(result).toBe('-1.5 кВт');
    });
});
