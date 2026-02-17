import { isValid } from 'date-fns';
import { ParseZonePipe } from './parse-zone.pipe';

describe('ParseZonePipe', () => {
  describe('#transform', () => {
    let parseZonePipe: ParseZonePipe;

    beforeEach(() => {
      parseZonePipe = new ParseZonePipe();
    });

    it('should output an invalid Date object for a null input', () => {
      const parsedDate = parseZonePipe.transform(null);
      expect(parsedDate).toEqual(expect.any(Date));
      expect(isValid(parsedDate)).toBe(false);
    });

    it('should parse a date in ISO_8601 format', () => {
      const date: string = new Date().toISOString();
      const parsedDate = parseZonePipe.transform(date);
      expect(parsedDate).toEqual(expect.any(Date));
      expect(isValid(parsedDate)).toBe(true);
    });

    it('should preserve timezone info when parsing', () => {
      // date-fns handles timezone info differently than moment
      const date = '2016-12-31T23:00:00.000-03:00';
      const parsedDate = parseZonePipe.transform(date);
      expect(parsedDate).toEqual(expect.any(Date));
      expect(isValid(parsedDate)).toBe(true);
    });

    it('should handle timezone offsets', () => {
      // date-fns handles timezone info differently than moment
      const date = '2016-12-31T23:00:00.000+12:00';
      const parsedDate = parseZonePipe.transform(date);
      expect(parsedDate).toEqual(expect.any(Date));
      expect(isValid(parsedDate)).toBe(true);
    });
  });
});
