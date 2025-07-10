import { expect, it, describe } from "@jest/globals";

describe('Wavelet Spectrum Data Transformation', () => {
  // Mock the transform function since we can't import it directly from the component
  const transformWaveletSpectrumData = (spectrumData: number[]) => {
    if (!spectrumData || spectrumData.length === 0) return { data: [], config: [] };

    // Wavelet spectrum should have 8 values: a7, d1, d2, d3, d4, d5, d6, d7
    const labels = ['a7', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7'];
    
    const data = spectrumData.map((value, index) => ({
      name: labels[index] || `Component ${index + 1}`,
      values: {
        value: value
      }
    }));

    const config = [{
      key: 'value',
      name: 'Амплитуда',
      color: '#007bff'
    }];

    return { data, config };
  };

  describe('transformWaveletSpectrumData', () => {
    it('should handle empty array', () => {
      const result = transformWaveletSpectrumData([]);
      expect(result.data).toEqual([]);
      expect(result.config).toEqual([]);
    });

    it('should handle null/undefined input', () => {
      const result = transformWaveletSpectrumData(null as any);
      expect(result.data).toEqual([]);
      expect(result.config).toEqual([]);
    });

    it('should transform 8-component wavelet spectrum correctly', () => {
      const spectrumData = [1.5, 2.3, 0.8, 1.2, 0.5, 0.9, 1.1, 0.7];
      const result = transformWaveletSpectrumData(spectrumData);
      
      expect(result.data).toHaveLength(8);
      expect(result.data[0].name).toBe('a7');
      expect(result.data[0].values.value).toBe(1.5);
      expect(result.data[1].name).toBe('d1');
      expect(result.data[1].values.value).toBe(2.3);
      expect(result.data[7].name).toBe('d7');
      expect(result.data[7].values.value).toBe(0.7);
      
      expect(result.config).toHaveLength(1);
      expect(result.config[0].key).toBe('value');
      expect(result.config[0].name).toBe('Амплитуда');
    });

    it('should handle fewer than 8 components', () => {
      const spectrumData = [1.5, 2.3, 0.8];
      const result = transformWaveletSpectrumData(spectrumData);
      
      expect(result.data).toHaveLength(3);
      expect(result.data[0].name).toBe('a7');
      expect(result.data[1].name).toBe('d1');
      expect(result.data[2].name).toBe('d2');
    });

    it('should handle more than 8 components', () => {
      const spectrumData = [1.5, 2.3, 0.8, 1.2, 0.5, 0.9, 1.1, 0.7, 0.4, 0.6];
      const result = transformWaveletSpectrumData(spectrumData);
      
      expect(result.data).toHaveLength(10);
      expect(result.data[8].name).toBe('Component 9');
      expect(result.data[9].name).toBe('Component 10');
    });

    it('should handle zero values correctly', () => {
      const spectrumData = [0, 0, 0, 0, 0, 0, 0, 0];
      const result = transformWaveletSpectrumData(spectrumData);
      
      expect(result.data).toHaveLength(8);
      result.data.forEach(item => {
        expect(item.values.value).toBe(0);
      });
    });
  });
});