import { isValid } from 'date-fns';
import { DateFormatPipe } from './date-format.pipe';
import { ParsePipe } from './parse.pipe';

describe('ParsePipe', () => {
  describe('#transform', () => {
    let parsePipe: ParsePipe;

    beforeEach(() => {
      parsePipe = new ParsePipe();
    });

    it('should output a Date object for a string date', () => {
      const dateString = '2015#09#13';
      const formatInputString = 'YYYY#MM#DD';
      const parsedDate = parsePipe.transform(dateString, formatInputString);
      expect(parsedDate).toEqual(expect.any(Date));
      expect(isValid(parsedDate)).toBe(true);

      expect(parsedDate.getFullYear()).toBe(2015);
      expect(parsedDate.getMonth()).toBe(8);
      expect(parsedDate.getDate()).toBe(13);
    });

    it('should be pipeable to amDateFormat', () => {
      const amDateFormat = new DateFormatPipe();
      const datetimeString = '01/02/2016';
      const formatInputString = 'DD/MM/YYYY';
      const momentFormatString = 'YYYY-MM-DD';
      const parseOutput = parsePipe.transform(datetimeString, formatInputString);
      expect(amDateFormat.transform(parseOutput, momentFormatString)).toEqual('2016-02-01');
    });

    it('should output a Date object for a string date with array of formats', () => {
      const dateString = '15--09//13';
      const formatInputStrings = ['YYYY#MM#DD', 'YY--MM//DD'];
      const parsedDate = parsePipe.transform(dateString, formatInputStrings);
      expect(parsedDate).toEqual(expect.any(Date));
      expect(isValid(parsedDate)).toBe(true);

      expect(parsedDate.getFullYear()).toBe(2015);
      expect(parsedDate.getMonth()).toBe(8);
      expect(parsedDate.getDate()).toBe(13);
    });
  });
});
