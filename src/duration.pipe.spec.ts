import { DurationPipe } from './duration.pipe';
import { NgxMomentOptions } from './moment-options';

describe('DurationPipe', () => {
  let pipe: DurationPipe;

  beforeEach(() => (pipe = new DurationPipe()));

  describe('#transform', () => {
    it('should throw when provided no arguments', () => {
      expect(() => pipe.transform(128)).toThrow(
        'DurationPipe: missing required time unit argument',
      );
    });

    it('should convert a duration to a human-readable string', () => {
      expect(pipe.transform(24, 'hours')).toMatch(/day|24 hours/);
      expect(pipe.transform(27, 'days')).toMatch(/27 days|month/);
      expect(pipe.transform(365, 'seconds')).toMatch(/6 minutes|minutes/);
      expect(pipe.transform(365, 'days')).toMatch(/year|365 days|12 months/);
      expect(pipe.transform(86400, 'seconds')).toMatch(/day|24 hours/);
    });

    it(`should convert '50 minutes' to contain 'minutes'`, () => {
      expect(pipe.transform(50, 'minutes')).toMatch(/minute/);
    });
  });

  describe('ctor with NgxMomentOptions', () => {
    const momentOptions: NgxMomentOptions = {
      relativeTimeThresholdOptions: {
        m: 59,
      },
    };

    beforeEach(() => (pipe = new DurationPipe(momentOptions)));

    it(`should convert '50 minutes' to contain 'minutes'`, () => {
      expect(pipe.transform(50, 'minutes')).toMatch(/minute/);
    });
  });
});
