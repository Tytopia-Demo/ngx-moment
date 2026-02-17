import { format } from 'date-fns';
import { SubtractPipe } from './subtract.pipe';

describe('SubtractPipe', () => {
  let pipe: SubtractPipe;

  beforeEach(() => (pipe = new SubtractPipe()));

  describe('#transform', () => {
    it('should throw when provided no arguments', () => {
      expect(() => (pipe.transform as any)(128)).toThrow(
        'SubtractPipe: missing required arguments',
      );
    });

    it('should subtract two hours', () => {
      const result = pipe.transform(new Date('2016-01-24 15:00:00'), 2, 'hours');
      expect(format(result, 'yyyy-MM-dd HH:mm:ss')).toBe('2016-01-24 13:00:00');
    });

    it('should subtract two days', () => {
      const result = pipe.transform(new Date('2016-01-24 15:00:00'), 2, 'days');
      expect(format(result, 'yyyy-MM-dd HH:mm:ss')).toBe('2016-01-22 15:00:00');
    });

    it('should subtract two years', () => {
      const result = pipe.transform(new Date('2016-01-24 15:00:00'), 2, 'years');
      expect(format(result, 'yyyy-MM-dd HH:mm:ss')).toBe('2014-01-24 15:00:00');
    });
  });
});
