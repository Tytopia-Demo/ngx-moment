import { isValid } from 'date-fns';
import { DateFormatPipe } from './date-format.pipe';
import { LocalTimePipe } from './local.pipe';

describe('LocalPipe', () => {
  describe('#transform', () => {
    let localPipe: LocalTimePipe;

    beforeEach(() => {
      localPipe = new LocalTimePipe();
    });

    it('should output an invalid Date object for a null input', () => {
      const localDate = localPipe.transform(null);
      expect(localDate).toEqual(expect.any(Date));
      expect(isValid(localDate)).toBe(false);
    });

    it('should output a Date object for a Date input', () => {
      const date = new Date();
      const localDate = localPipe.transform(date);
      expect(localDate).toEqual(expect.any(Date));
      expect(isValid(localDate)).toBe(true);
    });

    it('should output a Date object for a date input', () => {
      const date = new Date();
      const localDate = localPipe.transform(date);
      expect(localDate).toEqual(expect.any(Date));
      expect(isValid(localDate)).toBe(true);
    });

    it('should output a Date object for a string date', () => {
      const dateString = '2016-01-01';
      const localDate = localPipe.transform(dateString);
      expect(localDate).toEqual(expect.any(Date));
      expect(isValid(localDate)).toBe(true);
    });

    it('should output a Date object for a timestamp', () => {
      const timestamp: number = Date.now();
      const localDate = localPipe.transform(timestamp);
      expect(localDate).toEqual(expect.any(Date));
      expect(isValid(localDate)).toBe(true);
    });

    it('should be pipeable to amDateFormat', () => {
      const amDateFormat = new DateFormatPipe();
      const datetimeString = '2015-12-31T23:00:00.000-15:00';
      const momentFormatString = 'YYYY-MM';
      const localOutput = localPipe.transform(datetimeString);
      expect(amDateFormat.transform(localOutput, momentFormatString)).toEqual('2016-01');
    });
  });
});
