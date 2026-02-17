import { fromUnixTime } from 'date-fns';
import { FromUnixPipe } from './from-unix.pipe';

describe('FromUnixPipe', () => {
  describe('#transform', () => {
    it('should parse a unix timestamp number to Date', () => {
      const pipe = new FromUnixPipe();
      const result = pipe.transform(1456263980);
      expect(result).toEqual(fromUnixTime(1456263980));
    });

    it('should parse a unix timestamp string to Date', () => {
      const pipe = new FromUnixPipe();
      const result = pipe.transform('1456263980');
      expect(result).toEqual(fromUnixTime(1456263980));
    });
  });
});
